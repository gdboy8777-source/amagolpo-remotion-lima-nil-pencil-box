#!/usr/bin/env bash
# Fetch non-public-cleared media (narration, music) at run time from Drive. IDs come from Actions secrets – never committed.
set -euo pipefail
: "${NARRATION_FILE_ID:?missing}" "${MUSIC_FILE_ID:?missing}"
mkdir -p public/audio
get() { curl -sSL --retry 3 --max-time 300 "https://drive.google.com/uc?export=download&id=$1" -o "$2"; }
get "$NARRATION_FILE_ID" public/audio/narration.wav
get "$MUSIC_FILE_ID" public/audio/music.mp3
head -c 4 public/audio/narration.wav | grep -q RIFF || { echo "narration is not a WAV (Drive confirm page?)"; exit 1; }
head -c 3 public/audio/music.mp3 | grep -q ID3 || { echo "music is not an MP3"; exit 1; }
ls -la public/audio
