import json,glob,collections,math
rows=[json.loads(l) for f in glob.glob('/tmp/sp/'+__import__('sys').argv[1]+'_*.jsonl') for l in open(f)]
bad=[r for r in rows if r.get('err') or r.get('stall') or not r.get('over')]
D=collections.defaultdict(lambda:[0,0.0,0.0,[]])
for r in rows:
    if r in bad: continue
    m=(r['vpP']-r['vpA']) if r['seat']=='p' else (r['vpA']-r['vpP'])
    d=D[r['opp']]; d[0]+=1; d[1]+= 1 if m>0 else .5 if m==0 else 0; d[2]+=m; d[3].append(m)
print('games',len(rows),'bad',len(bad))
out=[]
for k,v in D.items():
    n=v[0]; w=v[1]/n; mu=v[2]/n; sd=math.sqrt(sum((x-mu)**2 for x in v[3])/max(1,n-1)); out.append((abs(w-.5),k,n,w,mu,sd/math.sqrt(n)))
for _,k,n,w,mu,se in sorted(out): print('%-30s n=%3d  Death Guard win %3.0f%% (±%2.0f)  avg margin %+5.1f ±%.1f'%(k,n,w*100,100*math.sqrt(w*(1-w)/n)*1.0,mu,se))
