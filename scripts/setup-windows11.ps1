# Script de configuracao para Windows 11 - Guia do Calouro UNEB Campus II
# Cria a pasta "projetos pessoais\guia\guia-calouro", clona a branch feat-gabriel-jacob e abre o site localmente.

$ErrorActionPreference = "Stop"

$baseDir = Join-Path $HOME "projetos pessoais\guia"
$repoDir = Join-Path $baseDir "guia-calouro"
$repoUrl = "https://github.com/Gabrieljacob512/guia-calouro.git"
$branch  = "feat-gabriel-jacob"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git nao encontrado neste Windows 11. Instale em https://git-scm.com/download/win e rode novamente." -ForegroundColor Red
    exit 1
}

New-Item -ItemType Directory -Force -Path $baseDir | Out-Null

if (Test-Path (Join-Path $repoDir ".git")) {
    Write-Host "Repositorio encontrado em '$repoDir'. Atualizando branch '$branch'..." -ForegroundColor Cyan
    Set-Location $repoDir
    git fetch origin $branch
    git checkout $branch
    git pull origin $branch
} else {
    Write-Host "Clonando Guia do Calouro em '$repoDir'..." -ForegroundColor Cyan
    Set-Location $baseDir
    git clone -b $branch $repoUrl "guia-calouro"
    Set-Location $repoDir
}

$indexFile = Join-Path $repoDir "index.html"
if (Test-Path $indexFile) {
    Write-Host "Concluido! Abrindo index.html no navegador padrao..." -ForegroundColor Green
    Start-Process $indexFile
} else {
    Write-Host "Repositorio atualizado em: $repoDir" -ForegroundColor Green
}
