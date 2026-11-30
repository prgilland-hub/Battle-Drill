#!/bin/bash
# Maggot Lords vs every patrol, 80 games each, defenders react. Run from tools/selfplay; results in cpf_<TAG>_*.jsonl.
TAG=${TAG:-N}; W=${W:-4}
for w in $(seq 0 $((W-1))); do DEF=1 node bal2.js $w $W 20 cpf_${TAG}_$w.jsonl 0 30 > cpf_${TAG}_$w.log 2>&1 & done; wait
python3 balan2.py cpf_$TAG
