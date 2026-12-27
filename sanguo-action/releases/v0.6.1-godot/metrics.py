import json,statistics,sys,glob
for pat in sys.argv[1:]:
 for f in sorted(glob.glob("test/"+pat+"-*.log")):
  d=[json.loads(x[4:]) for x in open(f) if x.startswith('RUN ')]
  if not d: continue
  n=len(d)
  print(f,n,'wins',sum(r[2]==1 for r in d),round(sum(r[2]==1 for r in d)*100/n,2),'time',round(statistics.mean(r[6] for r in d),2),'stage1/2/3',[sum(r[3]==i for r in d) for i in range(3)],'hurt',[round(statistics.mean(r[8][i] for r in d)) for i in range(3)], 'maxpop',max(r[9] for r in d))
