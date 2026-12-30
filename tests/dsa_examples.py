"""Execute only bundled original algorithm snippets using available local language toolchains."""
import json,os,subprocess,sys,tempfile,shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
ps=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {problems} from './dist/dsa-data.mjs';console.log(JSON.stringify(problems))"],cwd=ROOT,text=True))
def run(cmd,cwd):
 p=subprocess.run(cmd,cwd=cwd,text=True,capture_output=True,timeout=35)
 if p.returncode:raise RuntimeError(str(cmd)+': '+p.stderr)
 return p.stdout.strip().splitlines()
tested={}
with tempfile.TemporaryDirectory() as temp:
 p=Path(temp)
 for prob in ps:
  cases=prob['cases'];expected=[str(c[2]) for c in cases]
  for lang in ['python','js','ts','c','cpp','bash','java']:
   if lang=='c' and not shutil.which('gcc') or lang=='cpp' and not shutil.which('g++') or lang=='java' and not(shutil.which('javac') or os.getenv('ECJ_JAR')):continue
   s=prob['solutions'][lang]
   if lang=='python':
    (p/'main.py').write_text(s+'\n'+''.join(f'print(solve({a}, {t}))\n' for a,t,_ in cases));out=run([sys.executable,'main.py'],p)
   elif lang in ['js','ts']:
    f='main.'+('ts' if lang=='ts' else 'mjs');(p/f).write_text(s+'\n'+''.join(f'console.log(solve({a}, {t}));\n' for a,t,_ in cases));out=run(['node',f],p)
   elif lang=='bash':
    (p/'main.sh').write_text(s+'\n'+''.join('solve '+str(t)+' '+ ' '.join(map(str,a))+'\n' for a,t,_ in cases));out=run(['bash','main.sh'],p)
   elif lang=='c':
    body=''.join('{ int test[]={'+(','.join(map(str,a)) or '0')+'}; printf("%d\\n",solve(test,'+str(len(a))+','+str(t)+')); }\n' for a,t,_ in cases)
    (p/'main.c').write_text('#include <stdio.h>\n'+s+'\nint main(void){'+body+'}\n');run(['gcc','-std=c11','main.c','-o','run'],p);out=run([str(p/'run')],p)
   elif lang=='cpp':
    body=''.join('std::cout << solve(std::vector<int>{'+','.join(map(str,a))+'},'+str(t)+') << "\\n";\n' for a,t,_ in cases)
    (p/'main.cpp').write_text('#include <iostream>\n'+s+'\nint main(){'+body+'}\n');run(['g++','-std=c++17','main.cpp','-o','run'],p);out=run([str(p/'run')],p)
   elif lang=='java':
    body=''.join('System.out.println(solve(new int[]{'+','.join(map(str,a))+'},'+str(t)+'));\n' for a,t,_ in cases)
    (p/'Main.java').write_text('class Main{'+s+'\npublic static void main(String[] args){'+body+'}}')
    cmd=['javac','Main.java'] if shutil.which('javac') else ['java','-jar',os.environ['ECJ_JAR'],'-1.8','-proc:none','-d',str(p),'Main.java']
    run(cmd,p);out=run(['java','-cp',str(p),'Main'],p)
   assert out==expected,(lang,prob['id'],out,expected)
   tested[lang]=tested.get(lang,0)+len(cases)
print('Executed DSA sample/edge cases by language:',json.dumps(tested))
print('Other generated solutions are unexecuted on this host; use their language toolchains to verify.')
