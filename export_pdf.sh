#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

if [[ ! -x "$CHROME" ]]; then
  echo "未找到 Google Chrome：$CHROME" >&2
  exit 1
fi

for name in cards_printable rules_quick rules_detailed player_list; do
  echo "正在导出 ${name}.pdf ..."
  "$CHROME" \
    --headless=new \
    --disable-gpu \
    --no-pdf-header-footer \
    --print-to-pdf="${DIR}/${name}.pdf" \
    "file://${DIR}/${name}.html"
done

echo "全部 PDF 导出完成！"
ls -lh "${DIR}"/*.pdf
