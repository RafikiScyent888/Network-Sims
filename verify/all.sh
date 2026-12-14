#!/bin/bash
# verify/all.sh: every check on every page, run from the repository root (needs Playwright and Chromium; not needed to run the site).
#   AAA on painted pixels as each page opens, desk and phone (aaa-detail), then after pressing every tab, button and card (aaa-click),
#   the program footer (footcheck; the dashboard's own footer is a centred block; the VLSM answer key is a Word export, like the PDF keys,
#   and carries none), nothing under the Easier reading button, the Back bar or a page's own pinned header (covers), nothing wider than a
#   phone or off the left edge (wide), no words hidden by the page's own layout (overlap), nothing fetched from outside the site and no
#   missing file (outside), the Wi-Fi planner's own Tailwind, Font Awesome and Inter (twcheck), and the faults fixed on 14 December 2026,
#   with the windows only a drag, a drop or a filled-in form reaches (netdrive). Exits non-zero if any page fails. Pages: verify/pages.txt.
cd "$(dirname "$0")/.." || exit 2
mapfile -t PS < verify/pages.txt; fail=0
for P in index.html "${PS[@]}"; do
  out=$(node verify/aaa-detail.mjs . "$P" both 2>&1); echo "$out" | grep "^== \| x "; echo "$out" | grep -q "^== .*: [1-9][0-9]* of" && fail=1
done
for P in index.html "${PS[@]}"; do
  out=$(node verify/aaa-click.mjs . "$P" 2>&1); echo "$out" | grep "^== \| x "; echo "$out" | grep -q "; [1-9][0-9]* failing" && fail=1
done
FP=(); for P in "${PS[@]}"; do [ "$P" = "VLSM-CIDR Exercise Answer Key.htm" ] || FP+=("$P"); done
out=$(node verify/footcheck.mjs . "${FP[@]}"; node verify/footcheck.mjs . index.html --any-width)
echo "$out" | grep -v "^ok"; [ "$(echo "$out" | grep -c 'FOOTER FAILURES 0')" = 2 ] || fail=1
out=$(node verify/covers.mjs . index.html "${PS[@]}"); echo "$out" | grep -v ": clear"; echo "$out" | grep -q "COVERED 0" || fail=1
out=$(node verify/overlap.mjs . index.html "${PS[@]}"); echo "$out" | grep -v ": clear"; echo "$out" | grep -q "HIDDEN BY LAYOUT 0" || fail=1
out=$(node verify/wide.mjs . index.html "${PS[@]}"); echo "$out" | grep -v "+0px"; echo "$out" | grep -q "+[1-9]\|LEFT OF THE WINDOW" && fail=1
out=$(node verify/outside.mjs . index.html "${PS[@]}"); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "OUTSIDE FAILURES 0" || fail=1
out=$(node verify/twcheck.mjs . "Wi-Fi Coverage Planner/DevicePlacement.html"); echo "$out"
echo "$out" | grep -q "with no rule: none" && echo "$out" | grep -q "^errors: none" && echo "$out" | grep -q "^failed loads: none" && echo "$out" | grep -q "^outside requests: 0" || { echo "TWCHECK FAILED"; fail=1; }
out=$(node verify/netdrive.mjs .); echo "$out" | grep -v "^ok"; echo "$out" | grep -q "NET DRIVE FAILURES 0" || fail=1
echo "ALL CHECKS: $([ $fail = 0 ] && echo PASS || echo FAIL)"; exit $fail
