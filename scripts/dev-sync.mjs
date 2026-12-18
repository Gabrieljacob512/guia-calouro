import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  let port = 5500;
  let intervalSec = 5;
  let branch = "feat-gabriel-jacob";
  let noOpen = false;
  let noGit = false;

  for (const arg of argv) {
    if (arg.startsWith("--port=")) {
      const val = Number(arg.slice("--port=".length));
      if (Number.isInteger(val) && val >= 1024 && val <= 65525) port = val;
    } else if (arg.startsWith("--interval=")) {
      const val = Number(arg.slice("--interval=".length));
      if (Number.isFinite(val)) intervalSec = Math.max(3, Math.round(val));
    } else if (arg.startsWith("--branch=")) {
      const val = arg.slice("--branch=".length).trim();
      if (val) branch = val;
    } else if (arg === "--no-open") {
      noOpen = true;
    } else if (arg === "--no-git") {
      noGit = true;
    }
  }

  return { port, intervalSec, branch, noOpen, noGit };
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon",
};

const LIVE_RELOAD_SNIPPET = `<script>(function(){if(typeof EventSource==="undefined")return;var es=new EventSource("/__live_reload");es.onmessage=function(ev){if(ev&&ev.data==="reload"){window.location.reload();}};})();</script>`;

function timestamp() {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

function logInfo(msg) {
  console.log(`[${timestamp()}] ${msg}`);
}

function logWarn(msg) {
  console.warn(`\x1b[33m[${timestamp()}] ${msg}\x1b[0m`);
}

function execGit(args) {
  return new Promise((resolve, reject) => {
    execFile(
      "git",
      args,
      { cwd: ROOT, windowsHide: true, timeout: 15000 },
      (err, stdout, stderr) => {
        if (err) {
          err.stdout = stdout;
          err.stderr = stderr;
          reject(err);
        } else {
          resolve({ stdout: stdout.trim(), stderr: stderr.trim() });
        }
      }
    );
  });
}

function shouldIgnoreFile(relPath) {
  if (!relPath) return false;
  const norm = relPath.replace(/\\/g, "/");
  const segments = norm.split("/").filter(Boolean);
  if (segments.some((s) => s === ".git" || s === ".github" || s === "node_modules")) {
    return true;
  }
  const base = path.posix.basename(norm).toLowerCase();
  if (base === "desktop.ini" || base === "thumbs.db" || base === ".ds_store") {
    return true;
  }
  if (
    base.endsWith(".tmp") ||
    base.endsWith(".bak") ||
    base.endsWith(".swp") ||
    base.endsWith(".swo") ||
    base.endsWith(".log")
  ) {
    return true;
  }
  return false;
}

function resolveRequestPath(rawUrl) {
  const rawPath = String(rawUrl || "/").split("?")[0].split("#")[0];
  let decoded;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return { status: 400 };
  }

  if (decoded.includes("\0")) return { status: 403 };
  const slashNormalized = decoded.replace(/\\/g, "/");
  const rawSegments = slashNormalized.split("/");

  for (const seg of rawSegments) {
    if (seg === ".." || seg === ".git") {
      return { status: 403 };
    }
  }

  const cleanRel = slashNormalized.replace(/^\/+/, "") || "index.html";
  const candidate = path.resolve(ROOT, cleanRel);
  if (candidate !== ROOT && !candidate.startsWith(ROOT + path.sep)) {
    return { status: 403 };
  }

  return { status: 200, filePath: candidate };
}

function injectLiveReload(htmlText) {
  if (/(<\/body>)(?![\s\S]*<\/body>)/i.test(htmlText)) {
    return htmlText.replace(/(<\/body>)(?![\s\S]*<\/body>)/i, `${LIVE_RELOAD_SNIPPET}$1`);
  }
  return `${htmlText}\n${LIVE_RELOAD_SNIPPET}`;
}

function findBraveExecutable() {
  const candidates = [
    "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
    "C:\\Program Files (x86)\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
    process.env.LOCALAPPDATA
      ? path.join(
          process.env.LOCALAPPDATA,
          "BraveSoftware",
          "Brave-Browser",
          "Application",
          "brave.exe"
        )
      : "",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function openInBrowser(url) {
  if (process.platform === "win32") {
    const bravePath = findBraveExecutable();
    if (bravePath) {
      logInfo(`Abrindo no Brave: ${url}`);
      const child = spawn(bravePath, [url], { detached: true, stdio: "ignore" });
      child.unref();
      return;
    }
    logInfo(`Brave nao encontrado no caminho padrao; abrindo navegador padrao: ${url}`);
    const child = spawn("cmd", ["/c", "start", "", url], {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    });
    child.unref();
    return;
  }

  logInfo(`Abra no navegador: ${url}`);
}

const config = parseArgs(process.argv.slice(2));
const sseClients = new Set();
let reloadTimer = null;
let heartbeatTimer = null;
let gitTimer = null;
const watchers = [];
let shuttingDown = false;
let syncing = false;
let lastWarnKey = "";

function warnOnce(key, message) {
  if (lastWarnKey !== key) {
    lastWarnKey = key;
    logWarn(message);
  }
}

function clearWarn() {
  lastWarnKey = "";
}

function broadcastReload(reason) {
  if (shuttingDown || sseClients.size === 0) return;
  for (const res of sseClients) {
    try {
      res.write("data: reload\n\n");
    } catch {
      sseClients.delete(res);
    }
  }
  logInfo(`Navegador recarregado (${reason}).`);
}

function scheduleReload(reason) {
  if (shuttingDown) return;
  if (reloadTimer) clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => {
    reloadTimer = null;
    broadcastReload(reason);
  }, 250);
}

function startWatchers() {
  const onEvent = (_eventType, filename) => {
    const name = filename ? String(filename) : "";
    if (shouldIgnoreFile(name)) return;
    scheduleReload(name ? `alteracao em ${name.replace(/\\/g, "/")}` : "alteracao local");
  };

  try {
    const w = fs.watch(ROOT, { recursive: true }, onEvent);
    w.on("error", (err) => logWarn(`Aviso no observador de arquivos: ${err.message}`));
    watchers.push(w);
    return;
  } catch {
    // Fallback para plataformas onde fs.watch recursive nao e suportado
  }

  const dirs = [
    ROOT,
    path.join(ROOT, "assets"),
    path.join(ROOT, "assets", "css"),
    path.join(ROOT, "assets", "js"),
    path.join(ROOT, "assets", "data"),
    path.join(ROOT, "partials"),
    path.join(ROOT, "scripts"),
  ];

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    try {
      const w = fs.watch(dir, onEvent);
      w.on("error", () => {});
      watchers.push(w);
    } catch {}
  }
}

async function syncOnce() {
  if (shuttingDown || syncing) return;
  if (!fs.existsSync(path.join(ROOT, ".git"))) {
    warnOnce("no-git-dir", "Pasta .git nao encontrada — sincronizacao Git desativada.");
    return;
  }

  syncing = true;
  try {
    await execGit(["fetch", "origin", config.branch, "--quiet"]);
    const [{ stdout: localHead }, { stdout: remoteHead }] = await Promise.all([
      execGit(["rev-parse", "HEAD"]),
      execGit(["rev-parse", `origin/${config.branch}`]),
    ]);

    if (localHead === remoteHead) {
      clearWarn();
      return;
    }

    const { stdout: currentBranch } = await execGit(["branch", "--show-current"]);
    if (currentBranch !== config.branch) {
      warnOnce(
        `wrong-branch:${currentBranch}`,
        `Branch atual e '${currentBranch || "(detached)"}'. Mude para '${config.branch}' para receber atualizacoes automaticas.`
      );
      return;
    }

    const { stdout: dirty } = await execGit(["status", "--porcelain"]);
    if (dirty) {
      warnOnce(
        "dirty-tree",
        "Alteracoes locais detectadas no seu PC — sync pausado para nao sobrescrever seu trabalho."
      );
      return;
    }

    try {
      await execGit(["pull", "--ff-only", "origin", config.branch]);
      clearWarn();
      const { stdout: summary } = await execGit(["log", "-1", "--oneline"]);
      logInfo(`Atualizado: ${summary}`);
      scheduleReload("git-pull");
    } catch {
      warnOnce(
        "ff-failed",
        `Nao foi possivel fazer fast-forward automatico. Rode manualmente: git pull origin ${config.branch}`
      );
    }
  } catch (err) {
    warnOnce("fetch-err", `Falha temporaria ao consultar GitHub: ${err.message}`);
  } finally {
    syncing = false;
  }
}

const server = http.createServer((req, res) => {
  const reqUrl = req.url || "/";
  const reqPath = reqUrl.split("?")[0];

  if (reqPath === "/__live_reload") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-store",
      Connection: "keep-alive",
    });
    res.flushHeaders?.();
    res.write(": connected\n\n");
    sseClients.add(res);
    const cleanup = () => sseClients.delete(res);
    req.on("close", cleanup);
    res.on("close", cleanup);
    return;
  }

  const resolved = resolveRequestPath(reqUrl);
  if (resolved.status !== 200) {
    res.writeHead(resolved.status, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(resolved.status === 400 ? "Bad Request" : "Forbidden");
    return;
  }

  let target = resolved.filePath;
  try {
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, "index.html");
    }
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
      res.writeHead(404, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end("Not Found");
      return;
    }
  } catch {
    res.writeHead(500, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end("Internal Server Error");
    return;
  }

  const ext = path.extname(target).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  if (ext === ".html") {
    fs.readFile(target, "utf8", (err, html) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Internal Server Error");
        return;
      }
      const body = Buffer.from(injectLiveReload(html), "utf8");
      res.writeHead(200, {
        "Content-Type": contentType,
        "Content-Length": String(body.byteLength),
        "Cache-Control": "no-store",
      });
      res.end(body);
    });
    return;
  }

  fs.readFile(target, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": String(data.byteLength),
      "Cache-Control": "no-store",
    });
    res.end(data);
  });
});

function listenWithFallback(startPort, maxPort) {
  return new Promise((resolve, reject) => {
    let current = startPort;

    const tryNext = () => {
      const onError = (err) => {
        server.removeListener("listening", onListening);
        if (err && err.code === "EADDRINUSE" && current < maxPort) {
          current += 1;
          tryNext();
        } else {
          reject(err);
        }
      };

      const onListening = () => {
        server.removeListener("error", onError);
        resolve(current);
      };

      server.once("error", onError);
      server.once("listening", onListening);
      server.listen(current, "127.0.0.1");
    };

    tryNext();
  });
}

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  logInfo("Encerrando servidor ao vivo...");
  if (reloadTimer) clearTimeout(reloadTimer);
  if (heartbeatTimer) clearInterval(heartbeatTimer);
  if (gitTimer) clearInterval(gitTimer);
  for (const w of watchers) {
    try {
      w.close();
    } catch {}
  }
  for (const res of sseClients) {
    try {
      res.end();
    } catch {}
  }
  sseClients.clear();
  const forceExit = setTimeout(() => process.exit(0), 1000);
  forceExit.unref();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

listenWithFallback(config.port, config.port + 10)
  .then((boundPort) => {
    const url = `http://127.0.0.1:${boundPort}/index.html`;
    logInfo(`Servidor ao vivo rodando em ${url}`);
    startWatchers();

    heartbeatTimer = setInterval(() => {
      for (const res of sseClients) {
        try {
          res.write(": ping\n\n");
        } catch {
          sseClients.delete(res);
        }
      }
    }, 25000);
    heartbeatTimer.unref();

    if (!config.noGit) {
      logInfo(
        `Sincronizacao automatica ativa na branch '${config.branch}' (a cada ${config.intervalSec}s).`
      );
      syncOnce();
      gitTimer = setInterval(syncOnce, config.intervalSec * 1000);
    }

    if (!config.noOpen) {
      openInBrowser(url);
    }
    logInfo("Mantenha este terminal aberto. Pressione Ctrl+C para encerrar.");
  })
  .catch((err) => {
    console.error(`Erro ao iniciar servidor ao vivo: ${err.message}`);
    process.exit(1);
  });
