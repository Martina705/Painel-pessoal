# Painel Pessoal

Painel pessoal simples (HTML/CSS/JS puro, sem backend) com três cartões:

- **Tarefas** — lista de tarefas com checkbox, salva no `localStorage`.
- **Notas rápidas** — bloco de notas com salvamento automático.
- **Links úteis** — atalhos para sites favoritos.

Para usar, basta abrir `index.html` no navegador.

## Pack de mídia: yt-dlp + ffmpeg + whisper

O script `scripts/install-media-tools.sh` instala as ferramentas de linha de
comando usadas para baixar, converter e transcrever vídeos/áudios:

- [`yt-dlp`](https://github.com/yt-dlp/yt-dlp) — download de vídeos/áudios.
- [`ffmpeg`](https://ffmpeg.org/) — conversão e extração de áudio.
- [`whisper`](https://github.com/openai/whisper) — transcrição de áudio para texto.

### Instalação

```bash
./scripts/install-media-tools.sh
```

### Exemplo de uso

```bash
# Baixar apenas o áudio de um vídeo
yt-dlp -x --audio-format mp3 -o "audio.%(ext)s" <URL_DO_VIDEO>

# Transcrever o áudio para texto (em português)
whisper audio.mp3 --language Portuguese --model small
```
