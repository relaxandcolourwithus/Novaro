#!/bin/sh
# Einmal pro Sitzung: Pakete, 3D-Bibliothek, Stimme
cd "$(dirname "$0")" || exit 1
pip install -q --break-system-packages "sherpa-onnx==1.12.28" soundfile pillow playwright numpy 2>&1 | grep -i error
npm i --silent
mkdir -p tts work
[ -d tts/kokoro-multi-lang-v1_0 ] || { curl -fsSL -o tts/k.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 && tar xjf tts/k.tar.bz2 -C tts && rm tts/k.tar.bz2; }
echo bereit
