#!/usr/bin/env bash
# Загружает dist/client на хостинг по FTP с шифрованием (FTPS).
# Нужны переменные FTP_HOST, FTP_USER, LFTP_PASSWORD и, при необходимости, FTP_DIR.
set -euo pipefail

: "${FTP_HOST:?}" "${FTP_USER:?}" "${LFTP_PASSWORD:?}"
export LFTP_PASSWORD
FTP_DIR="${FTP_DIR:-.}"

cd "$(dirname "$0")/../dist/client"
test -s index.html

# Сначала новые файлы assets, потом страницы, которые на них ссылаются, и только
# в конце удаляются старые assets. Остальные файлы на хостинге не удаляются.
lftp <<LFTP
set cmd:fail-exit yes
set net:timeout 30
set net:max-retries 3
set ftp:ssl-force yes
set ftp:ssl-protect-data yes
set ftp:list-options -a
open --user "$FTP_USER" --env-password "$FTP_HOST"
cd "$FTP_DIR"
mirror --reverse --no-perms --verbose assets assets
mirror --reverse --no-perms --verbose --exclude-glob .gitkeep . .
mirror --reverse --no-perms --verbose --delete assets assets
bye
LFTP
