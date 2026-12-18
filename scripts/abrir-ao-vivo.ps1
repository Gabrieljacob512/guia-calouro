# Launcher ao vivo para Windows 11 - Guia do Calouro UNEB
# Atualiza a pasta local pela branch feat-gabriel-jacob, abre no Brave e recarrega a cada mudanca.

$ErrorActionPreference = "Stop"

$repoDir = Split-Path -Parent $PSScriptRoot
Set-Location $repoDir

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git nao encontrado neste Windows 11. Instale com: winget install Git.Git" -ForegroundColor Red
    exit 1
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js nao encontrado neste Windows 11. Instale com: winget install OpenJS.NodeJS.LTS" -ForegroundColor Red
    exit 1
}

if (Test-Path (Join-Path $repoDir ".git")) {
    git fetch origin feat-gabriel-jacob --quiet
    $currentBranch = (git branch --show-current).Trim()
    $dirty = git status --porcelain
    if ($currentBranch -eq "feat-gabriel-jacob" -and -not $dirty) {
        git pull --ff-only origin feat-gabriel-jacob
    }
}

Write-Host "Iniciando sincronizacao automatica com GitHub e recarga no Brave..." -ForegroundColor Cyan
node scripts/dev-sync.mjs @args
