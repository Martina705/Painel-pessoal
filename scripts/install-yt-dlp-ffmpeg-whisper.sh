#!/usr/bin/env bash
# Instala o pack yt-dlp + ffmpeg + whisper para baixar e transcrever vídeos/áudios.
set -euo pipefail

echo "==> Instalando pack: yt-dlp + ffmpeg + whisper"

if command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update
  sudo apt-get install -y ffmpeg python3-pip
elif command -v brew >/dev/null 2>&1; then
  brew install ffmpeg
else
  echo "Gerenciador de pacotes não suportado automaticamente. Instale o ffmpeg manualmente: https://ffmpeg.org/download.html" >&2
fi

python3 -m pip install --upgrade pip
python3 -m pip install --upgrade yt-dlp openai-whisper

echo "==> Verificando instalação"
yt-dlp --version
ffmpeg -version | head -n 1
whisper --help >/dev/null && echo "whisper OK"

echo "==> Pack instalado com sucesso."
