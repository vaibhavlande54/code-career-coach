"""Python-side inference of exported coefficients; no external service."""
from pathlib import Path
import json, re, math, argparse
MODEL=json.loads((Path(__file__).resolve().parents[1]/'dist/model.mjs').read_text().removeprefix('export default ').strip().removesuffix(';'))
def predict(text):
    t=re.findall('[a-z0-9]+',text.lower()); tokens=t+[a+' '+b for a,b in zip(t,t[1:])]
    cnt={}
    for s in tokens:
        if s in MODEL['vocabulary']:
            i=MODEL['vocabulary'][s];cnt[i]=cnt.get(i,0)+1
    if not cnt:return []
    w=[(i,(1+math.log(n))*MODEL['idf'][i]) for i,n in cnt.items()];l2=math.sqrt(sum(x*x for _,x in w))
    z=[b+sum(coef[i]*x/l2 for i,x in w) for b,coef in zip(MODEL['intercept'],MODEL['coef'])]
    mx=max(z);p=[math.exp(s-mx) for s in z];total=sum(p)
    return sorted(zip(MODEL['classes'],[s/total for s in p]),key=lambda x:-x[1])
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('answer');args=parser.parse_args();print(json.dumps(predict(args.answer)[:3],indent=2))
