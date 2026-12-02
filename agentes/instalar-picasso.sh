#!/usr/bin/env bash
# Instala o agente Picasso globalmente (vale para qualquer pasta/conversa do Claude Code).
set -euo pipefail
dest="$HOME/.claude/agents"
mkdir -p "$dest"
curl -fsSL https://raw.githubusercontent.com/eltonluciano079-oss/projetos.exe/helena-chagas-nail-design/agentes/picasso.md -o "$dest/picasso.md"
echo "Picasso instalado em $dest/picasso.md. Abra uma nova conversa e diga: agente Picasso"
