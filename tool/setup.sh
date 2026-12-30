#!/bin/sh
# Einmal pro Sitzung: Pakete, 3D-Bibliothek, Stimme
cd "$(dirname "$0")" || exit 1
pip install -q --break-system-packages "sherpa-onnx==1.12.28" soundfile pillow playwright numpy 2>&1 | grep -i error
npm i --silent
mkdir -p tts work
[ -d tts/kokoro-multi-lang-v1_0 ] || { curl -fsSL -o tts/k.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 && tar xjf tts/k.tar.bz2 -C tts && rm tts/k.tar.bz2; }
# Deutsche Stimmen (Supertonic 3), eigene Paketversion, damit die englischen Stimmen gleich bleiben
[ -d tts/py_de/sherpa_onnx ] || pip install -q --no-deps --target tts/py_de "sherpa-onnx==1.13.8" "sherpa-onnx-core==1.13.8" 2>&1 | grep -i error
[ -d tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11 ] || { curl -fsSL -o tts/s.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 && tar xjf tts/s.tar.bz2 -C tts && rm tts/s.tar.bz2; }
echo bereit
