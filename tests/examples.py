"""Execute original worked examples where the toolchain is present, never learner input."""
import json,subprocess,shutil,sys,tempfile,sqlite3,os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {tracks} from './dist/lessons.mjs';console.log(JSON.stringify(tracks))"],cwd=ROOT,text=True))
d={l['id']:l for t in data for l in t['lessons']}
def run(cmd,code=None,cwd=None):
 env=dict(os.environ)
 if cmd[0]=='go' and cwd:
  env['GOCACHE']=str(Path(cwd)/'gocache');env['GOPATH']=str(Path(cwd)/'gopath')
 proc=subprocess.run(cmd,input=code,capture_output=True,text=True,cwd=cwd,timeout=90,env=env)
 if proc.returncode:raise RuntimeError(f'{cmd}: {proc.stderr}')
 return proc.stdout.strip()
def check(name,actual,expected):
 assert actual==expected,(name,actual,expected)
 print('PASS',name,repr(actual))
for key,expected in [('python-1','300'),('python-2','[3] [4]'),('python-3','0')]:
 check(key,run([sys.executable,'-c',d[key]['code']]),expected)
for key,expected in [('js-1','false'),('js-2','[ 20, 40 ]'),('js-3','A\nC\nB')]:
 check(key,run(['node','-e',d[key]['code']]),expected)
for key,expected in [('bash-1','Ada Lovelace'),('bash-2','yes'),('bash-3','one\ntwo')]:
 check(key,run(['bash','-c',d[key]['code']]),expected)
con=sqlite3.connect(':memory:');con.executescript("CREATE TABLE students(name,marks);INSERT INTO students VALUES('A',60),('B',59);CREATE TABLE customers(id);INSERT INTO customers VALUES(1),(2);CREATE TABLE orders(id,customer_id);INSERT INTO orders VALUES(3,1);CREATE TABLE sales(product,amount);INSERT INTO sales VALUES('pen',600),('pen',500),('book',900);")
for n,exp in [('sql-1',[('A',)]),('sql-2',[(1,3),(2,None)]),('sql-3',[('pen',1100)])]:
 check(n,str(con.execute(d[n]['code']).fetchall()),str(exp))
with tempfile.TemporaryDirectory() as temp:
 p=Path(temp)
 if shutil.which('gcc'):
  for key,code,expect in [('c-1',d['c-1']['code'],'2'),('c-2','#include <stdio.h>\nint main(void){'+d['c-2']['code']+' printf("%d\\n", *p);}', '4'),('c-3','#include <stdlib.h>\n#include <stdio.h>\nint main(void){'+d['c-3']['code']+' if(!p)puts("null");}', 'null')]:
   (p/'prog.c').write_text(code);run(['gcc','-std=c11','-Wall','-Wextra','prog.c','-o','prog'],cwd=p);check(key,run([str(p/'prog')]),expect)
 if shutil.which('g++'):
  for key,code,expect in [('cpp-1',d['cpp-1']['code'],'9'),('cpp-2',d['cpp-2']['code'],'3'),('cpp-3',d['cpp-3']['code']+'\nstd::cout<<*p;','42')]:
   (p/'prog.cpp').write_text('#include <iostream>\n#include <vector>\n#include <memory>\nint main(){'+code+'\n}');run(['g++','-std=c++17','prog.cpp','-o','prog'],cwd=p);check(key,run([str(p/'prog')]),expect)
 if shutil.which('go') and subprocess.run(['go','version'],capture_output=True,text=True).stdout.startswith('go version go'):
  for key,expected in [('go-1','6'),('go-2','[2 4]'),('go-3','invalid')]:
   imports='"fmt"' if key!='go-3' else '("fmt";"strconv")'
   (p/'main.go').write_text('package main\nimport '+imports+'\nfunc main(){\n'+d[key]['code']+'\n}')
   check(key,run(['go','run','main.go'],cwd=p),expected)
print('Remaining language examples are reviewed snippets; execution requires their respective toolchains.')
