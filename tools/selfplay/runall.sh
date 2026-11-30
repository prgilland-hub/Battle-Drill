#!/bin/bash
cd /tmp/sp
for w in 0 1; do DEF=1 node bal2.js $w 2 20 cpf_N_$w.jsonl 0 30 > cpf_N_$w.log 2>&1 & done; wait
for w in 0 1; do APP=/tmp/app.pre-cp2.html DEF=1 node bal2.js $w 2 20 cpf_O_$w.jsonl 0 30 > cpf_O_$w.log 2>&1 & done; wait
echo done > cpf_done
