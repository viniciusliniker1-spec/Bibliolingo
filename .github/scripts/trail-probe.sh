#!/usr/bin/env bash
# Instala o APK, entra como visitante e registra a tela e o log da trilha por 90 s.
set -u
OUT=probe-out; mkdir -p $OUT
adb wait-for-device
adb install -r app.apk > $OUT/install.txt 2>&1 || { cat $OUT/install.txt; exit 1; }
adb logcat -c
adb shell monkey -p com.bibliolingo.app -c android.intent.category.LAUNCHER 1
tap_text() {
  for i in $(seq 1 30); do
    adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1
    adb pull /sdcard/ui.xml $OUT/ui.xml >/dev/null 2>&1
    b=$(python3 - "$1" <<'PY'
import re,sys
x=open('probe-out/ui.xml',encoding='utf-8').read()
for m in re.finditer(r'<node [^>]*>',x):
    n=m.group(0)
    if sys.argv[1] in n:
        a,b,c,d=map(int,re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',n).groups());print((a+c)//2,(b+d)//2);break
PY
)
    if [ -n "$b" ]; then adb shell input tap $b; echo "tapped $1 at $b"; return 0; fi
    adb shell input swipe 160 560 160 120 300; sleep 2
  done
  echo "not found: $1"; return 1
}
sleep 10; adb exec-out screencap -p > $OUT/00-start.png
tap_text "Continuar como visitante"
START=$(date +%s)
for t in 3 6 10 20 40 60 90; do
  while [ $(( $(date +%s) - START )) -lt $t ]; do sleep 1; done
  adb exec-out screencap -p > $OUT/t$t.png
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; adb pull /sdcard/ui.xml $OUT/ui-t$t.xml >/dev/null 2>&1
  echo "t=$t: $(grep -o 'Preparando sua trilha\|Diagnóstico[^"]*' $OUT/ui-t$t.xml | head -2 | tr '\n' ' ')"
done
adb logcat -d > $OUT/logcat.txt
grep -E "ReactNativeJS|Bibliolingo|AndroidRuntime|FATAL|ANR" $OUT/logcat.txt | head -300
