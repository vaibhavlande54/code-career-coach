"""Train an original supervised text-topic classifier and export browser-safe coefficients."""
import json, hashlib, re
from pathlib import Path
import numpy as np
import sklearn
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix
ROOT=Path(__file__).resolve().parent.parent
def read_tsv(path):
    return [line.split('\t',1) for line in path.read_text(encoding='utf8').splitlines() if line.strip()]
def train():
    train=read_tsv(ROOT/'ml/examples.tsv')+json.loads((ROOT/'ml/references.json').read_text())
    hold=read_tsv(ROOT/'ml/holdout.tsv')
    assert {x.casefold() for _,x in train}.isdisjoint({x.casefold() for _,x in hold})
    v=TfidfVectorizer(lowercase=True, token_pattern=r'[a-zA-Z0-9]+', ngram_range=(1,2), norm='l2', sublinear_tf=True)
    x=v.fit_transform([t for _,t in train])
    model=LogisticRegression(C=12,max_iter=1000,class_weight='balanced',random_state=7).fit(x,[y for y,_ in train])
    hx=v.transform([t for _,t in hold]); y=[a for a,_ in hold]; p=model.predict(hx); probs=model.predict_proba(hx)
    top3=np.argsort(-probs,axis=1)[:,:3]
    metrics={'train_examples':len(train),'heldout_examples':len(hold),'classes':len(model.classes_),'features':len(v.vocabulary_),'top1_correct':int(sum(p==y)),'top3_correct':int(sum(y[i] in model.classes_[top3[i]] for i in range(len(y)))),'top1_accuracy':float(accuracy_score(y,p)),'macro_f1':float(f1_score(y,p,average='macro',zero_division=0)),'scope':'Original authored examples and independent held-out paraphrases, not real interview data or factual correctness.'}
    artifact={'version':'1.0','framework':'scikit-learn '+sklearn.__version__,'algorithm':'TF-IDF + multinomial logistic regression','classes':model.classes_.tolist(),'vocabulary':v.vocabulary_,'idf':v.idf_.round(10).tolist(),'coef':model.coef_.round(10).tolist(),'intercept':model.intercept_.round(10).tolist(),'metrics':metrics}
    js='export default '+json.dumps(artifact,separators=(',',':'),ensure_ascii=True)+';\n'
    (ROOT/'dist/model.mjs').write_text(js)
    expected=[{'answer':t,'label':label,'prediction':str(pred),'top3':model.classes_[indices].tolist(),'probs':prob.tolist()} for (label,t),pred,indices,prob in zip(hold,p,top3,probs)]
    (ROOT/'ml/heldout-results.json').write_text(json.dumps({'metrics':metrics,'predictions':expected},indent=2))
    print(json.dumps(metrics,indent=2))
if __name__=='__main__': train()
