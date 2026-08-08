#!/usr/bin/env bash
# Instala o pack de ferramentas de mídia usado pelo Painel Pessoal:
# yt-dlp (download de vídeos/áudio), ffmpeg (conversão/extração de áudio)
# e whisper (transcrição de áudio para texto).
set -euo pipefail

echo "==> Instalando ffmpeg..."
if command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update
  sudo apt-get install -y --no-install-recommends ffmpeg
elif command -v brew >/dev/null 2>&1; then
  brew install ffmpeg
else
  echo "Gerenciador de pacotes não suportado automaticamente. Instale o ffmpeg manualmente." >&2
  exit 1
fi

echo "==> Instalando yt-dlp e whisper (via pip)..."
pip3 install --upgrade yt-dlp openai-whisper

echo "==> Verificando instalação..."
ffmpeg -version | head -n 1
yt-dlp --version
whisper --help >/dev/null && echo "whisper OK"

echo "==> Pack instalado com sucesso: yt-dlp + ffmpeg + whisper"
