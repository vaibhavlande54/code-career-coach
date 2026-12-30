"""Generate original equivalent DSA implementations from an integer-array algorithm IR."""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
# IR: let, set, while, if, return, array. Expressions use A(index), D(index), LEN, DIV(expr,expr).
def V(name,expr):return ('let',name,expr)
def S(name,expr):return ('set',name,expr)
def W(cond,*body):return ('while',cond,body)
def I(cond,*body):return ('if',cond,body)
def R(expr):return ('return',expr)
def ARR(size,value):return ('array',size,value)
problems=[
 dict(id='sum-positive',title='Sum positive numbers',level='Easy',tags=['Array','Loops','Aptitude'],prompt='Given an integer array, return the sum of strictly positive elements. Empty input returns 0.',example='[5,-2,0,7] → 12',cases=[[[5,-2,0,7],0,12],[[],0,0],[[-4,-3],0,0],[[2],0,2]],approach='Scan once, adding only values greater than zero.',complexity='O(n) time, O(1) auxiliary space',hint='Keep a running total.',ir=[V('n','LEN'),V('total','0'),V('i','0'),W('i < n',I('A(i) > 0',S('total','total + A(i)')),S('i','i + 1')),R('total')]),
 dict(id='first-index',title='First matching index',level='Easy',tags=['Array','Search'],prompt='Return the zero-based index of the first occurrence of target, or −1 if absent. This also handles an empty array.',example='[8,3,8], target 8 → 0',cases=[[[8,3,8],8,0],[[1,5,9],9,2],[[],1,-1],[[3,3],7,-1]],approach='Visit elements in order and stop at the first match.',complexity='O(n) time, O(1) auxiliary space',hint='Return immediately after finding target.',ir=[V('n','LEN'),V('i','0'),W('i < n',I('A(i) == target',R('i')),S('i','i + 1')),R('-1')]),
 dict(id='count-even',title='Count even elements',level='Easy',tags=['Array','Arithmetic','Aptitude'],prompt='Count the elements evenly divisible by 2, including zero and negative even integers.',example='[4,-3,0,-8] → 3',cases=[[[4,-3,0,-8],0,3],[[],0,0],[[1,3,5],0,0],[[-2],0,1]],approach='Increment a counter when the remainder modulo two is zero.',complexity='O(n) time, O(1) auxiliary space',hint='Check value mod 2.',ir=[V('n','LEN'),V('total','0'),V('i','0'),W('i < n',I('A(i) % 2 == 0',S('total','total + 1')),S('i','i + 1')),R('total')]),
 dict(id='binary-search',title='Binary search',level='Medium',tags=['Array','Search','Complexity'],prompt='Given an ascending array of distinct integers and a target, return its zero-based position or −1.',example='[2,6,8,11], target 8 → 2',cases=[[[2,6,8,11],8,2],[[],0,-1],[[1],1,0],[[2,6],5,-1]],approach='Maintain inclusive low/high bounds; halve the search range on every comparison. Use low + (high−low)/2 to avoid midpoint overflow.',complexity='O(log n) time, O(1) auxiliary space',hint='Discard the half that cannot contain the value.',ir=[V('n','LEN'),V('lo','0'),V('hi','n - 1'),W('lo <= hi',V('mid','lo + DIV(hi - lo,2)'),I('A(mid) == target',R('mid')),I('A(mid) < target',S('lo','mid + 1')),I('A(mid) > target',S('hi','mid - 1'))),R('-1')]),
 dict(id='max-subarray',title='Maximum contiguous sum',level='Medium',tags=['Array','Dynamic Programming'],prompt='Return the maximum sum over nonempty contiguous subarrays; define the result for an empty array as 0.',example='[-2,4,-1,3,-8] → 6',cases=[[[-2,4,-1,3,-8],0,6],[[ -5,-2,-8],0,-2],[[],0,0],[[7],0,7]],approach='Kadane’s algorithm: at each element choose between starting a new segment or extending the current segment; track the best.',complexity='O(n) time, O(1) auxiliary space',hint='A negative running sum can hurt the next segment.',ir=[V('n','LEN'),I('n == 0',R('0')),V('curr','A(0)'),V('best','curr'),V('i','1'),W('i < n',S('curr','curr + A(i)'),I('curr < A(i)',S('curr','A(i)')),I('curr > best',S('best','curr')),S('i','i + 1')),R('best')]),
 dict(id='sorted-pair',title='Pair sum in sorted array',level='Medium',tags=['Array','Two Pointers','Search'],prompt='Given a nondecreasing integer array and target, return 1 if two distinct positions sum to target and 0 otherwise.',example='[1,3,6,9], target 10 → 1',cases=[[[1,3,6,9],10,1],[[1,2,4],8,0],[[4,4],8,1],[[2],4,0]],approach='Start pointers at both ends. Move the lower pointer right if sum is too small, otherwise move the higher pointer left.',complexity='O(n) time, O(1) auxiliary space',hint='Sorted order gives a direction for the next comparison.',ir=[V('n','LEN'),V('lo','0'),V('hi','n - 1'),W('lo < hi',V('total','A(lo) + A(hi)'),I('total == target',R('1')),I('total < target',S('lo','lo + 1')),I('total > target',S('hi','hi - 1'))),R('0')]),
 dict(id='min-coins',title='Minimum coins',level='Hard',tags=['Dynamic Programming','Optimization'],prompt='Given positive coin denominations (unlimited supply) and target from 0 to 10000, return the fewest coins to make target, or −1 if impossible.',example='[1,3,4], target 6 → 2',cases=[[[1,3,4],6,2],[[2],3,-1],[[],0,0],[[5,7],14,2],[[3],1,-1]],approach='Let dp[v] be the minimum coins for amount v. Initialize dp[0]=0 and other cells to target+1. For each amount try every coin.',complexity='O(n·target) time, O(target) auxiliary space',hint='A solution for a smaller amount can be reused.',ir=[I('target < 0',R('-1')),I('target > 10000',R('-1')),V('n','LEN'),V('limit','target + 1'),ARR('target + 1','limit'),S('D(0)','0'),V('v','1'),W('v <= target',V('j','0'),W('j < n',V('coin','A(j)'),I('coin > 0 AND coin <= v',V('candidate','D(v - coin) + 1'),I('candidate < D(v)',S('D(v)','candidate'))),S('j','j + 1')),S('v','v + 1')),I('D(target) == limit',R('-1')),R('D(target)')]),
 dict(id='lis',title='Longest increasing subsequence',level='Hard',tags=['Dynamic Programming','Array'],prompt='Return the length of the longest strictly increasing subsequence, not necessarily contiguous. Empty input returns 0. Up to 2000 elements.',example='[3,1,2,5,4,7] → 4',cases=[[[3,1,2,5,4,7],0,4],[[2,2,2],0,1],[[],0,0],[[5,4,3,2],0,1],[[1,2,3],0,3]],approach='dp[i] is the longest increasing subsequence ending at i. Initialize each nonempty position to 1 and check earlier smaller elements.',complexity='O(n²) time, O(n) auxiliary space',hint='Do not require adjacent elements; compare each earlier endpoint.',ir=[V('n','LEN'),I('n == 0',R('0')),ARR('n','1'),V('best','1'),V('i','0'),W('i < n',V('j','0'),W('j < i',I('A(j) < A(i) AND D(j) + 1 > D(i)',S('D(i)','D(j) + 1')),S('j','j + 1')),I('D(i) > best',S('best','D(i)')),S('i','i + 1')),R('best')]),
 dict(id='min-jumps',title='Minimum jumps to last index',level='Hard',tags=['Dynamic Programming','Optimization'],prompt='Each nonnegative integer gives the maximum jump distance from that position. Return minimum jumps from first to last, −1 if unreachable, and 0 for empty or one element. Up to 2000 elements.',example='[2,3,1,1,4] → 2',cases=[[[2,3,1,1,4],0,2],[[0,2],0,-1],[[],0,0],[[0],0,0],[[1,1,1],0,2]],approach='dp[i] is the shortest path length to position i in a forward-only graph. Check previous reachable positions that can jump to i.',complexity='O(n²) time, O(n) auxiliary space (greedy O(n) possible)',hint='Use a sentinel for unreachable states.',ir=[V('n','LEN'),I('n <= 1',R('0')),V('limit','n + 1'),ARR('n','limit'),S('D(0)','0'),V('i','1'),W('i < n',V('j','0'),W('j < i',I('A(j) >= i - j AND D(j) + 1 < D(i)',S('D(i)','D(j) + 1')),S('j','j + 1')),S('i','i + 1')),I('D(n - 1) == limit',R('-1')),R('D(n - 1)')])
]
languages={'python':'Python','java':'Java','js':'JavaScript','ts':'TypeScript','c':'C','cpp':'C++','csharp':'C#','go':'Go','rust':'Rust','kotlin':'Kotlin','swift':'Swift','php':'PHP','ruby':'Ruby','r':'R','bash':'Bash','dart':'Dart'}
braces={'java','js','ts','c','cpp','csharp','go','rust','kotlin','swift','php','dart'}
# Avoid duplicate declarations within one lexical loop. All LET names are unique in corresponding scope.
def expr(s,L):
 def arr(m):
  name='a' if m[1]=='A' else 'dp'; i=m[2]
  if L=='rust': return name+'[('+i+') as usize]'
  if L=='r': return name+'[('+i+') + 1]'
  return name+'['+i+']'
 s=re.sub(r'\b([AD])\(([^()]+)\)',arr,s)
 length={'python':'len(a)','java':'a.length','js':'a.length','ts':'a.length','c':'nInput','cpp':'static_cast<int>(a.size())','csharp':'a.Length','go':'len(a)','rust':'(a.len() as i32)','kotlin':'a.size','swift':'a.count','php':'count(a)','ruby':'a.length','r':'length(a)','bash':'${#a[@]}','dart':'a.length'}[L]
 s=s.replace('LEN',length)
 def div(m):
  x,y=m[1],m[2]
  if L in ['js','ts']:return f'Math.floor(({x}) / ({y}))'
  if L=='php':return f'intdiv({x}, {y})'
  op={'python':'//','r':'%/%','dart':'~/'}.get(L,'/')
  return f'(({x}) {op} ({y}))'
 s=re.sub(r'DIV\(([^,]+),([^()]+)\)',div,s)
 s=s.replace(' AND ',' and ' if L=='python' else ' && ')
 if L=='r':s=s.replace(' % ',' %% ')
 if L=='php':
  # prefix variables, not known functions or keywords.
  s=re.sub(r'\b(a|dp|target|n|i|j|lo|hi|mid|curr|best|total|coin|candidate|limit|v)\b',r'$\1',s)
 return s
def headers(L):
 return {'python':'def solve(a, target=0):','java':'static int solve(int[] a, int target) {','js':'function solve(a, target = 0) {','ts':'function solve(a: number[], target: number = 0): number {','c':'int solve(const int *a, int nInput, int target) {','cpp':'int solve(const std::vector<int>& a, int target) {','csharp':'static int Solve(int[] a, int target) {','go':'func solve(a []int, target int) int {','rust':'fn solve(a: &[i32], target: i32) -> i32 {','kotlin':'fun solve(a: IntArray, target: Int): Int {','swift':'func solve(_ a: [Int], _ target: Int) -> Int {','php':'function solve(array $a, int $target = 0): int {','ruby':'def solve(a, target = 0)','r':'solve <- function(a, target=0) {','bash':'solve() {\n  local target="$1"; shift\n  local -a a=("$@")','dart':'int solve(List<int> a, int target) {'}[L]
def emit(ir,L,depth=1):
 out=[];p='    '*depth
 for inst in ir:
  op=inst[0]
  if op in ('while','if'):
   cond=expr(inst[1],L)
   cond=cond.replace(' && ',' && ')
   if L=='python':out.append(p+op+' '+cond+':');out+=emit(inst[2],L,depth+1)
   elif L=='ruby':out.append(p+op+' '+cond);out+=emit(inst[2],L,depth+1);out.append(p+'end')
   elif L=='bash':out.append(p+op+' (( '+cond+' )); '+('do' if op=='while' else 'then'));out+=emit(inst[2],L,depth+1);out.append(p+('done' if op=='while' else 'fi'))
   else:
    condwrap=L in {'java','js','ts','c','cpp','csharp','kotlin','php','r','dart'}
    out.append(p+('for' if L=='go' and op=='while' else op)+' '+('('+cond+')' if condwrap else cond)+' {');out+=emit(inst[2],L,depth+1);out.append(p+'}')
  elif op=='array':
   size,val=expr(inst[1],L),expr(inst[2],L);se=';'
   if L=='python':out.append(p+f'dp = [{val}] * ({size})')
   elif L in ['js','ts']:out.append(p+f'let dp = Array({size}).fill({val});')
   elif L=='java':out += [p+f'int[] dp = new int[{size}];',p+f'java.util.Arrays.fill(dp, {val});']
   elif L=='c':out += [p+f'int dp[{size}];',p+f'for (int k = 0; k < {size}; k++) dp[k] = {val};']
   elif L=='cpp':out.append(p+f'std::vector<int> dp({size}, {val});')
   elif L=='csharp':out += [p+f'int[] dp = new int[{size}];',p+f'for (int k = 0; k < {size}; k++) dp[k] = {val};']
   elif L=='go':out += [p+f'dp := make([]int, {size})',p+f'for k := range dp {{ dp[k] = {val} }}']
   elif L=='rust':out.append(p+f'let mut dp = vec![{val}; ({size}) as usize];')
   elif L=='kotlin':out.append(p+f'val dp = IntArray({size}) {{ {val} }}')
   elif L=='swift':out.append(p+f'var dp = Array(repeating: {val}, count: {size})')
   elif L=='php':out.append(p+f'$dp = array_fill(0, {size}, {val});')
   elif L=='ruby':out.append(p+f'dp = Array.new({size}, {val})')
   elif L=='r':out.append(p+f'dp <- rep({val}, {size})')
   elif L=='bash':out += [p+'local -a dp=()',p+f'local k; for ((k=0; k<({size}); k++)); do dp[k]=$(({val})); done']
   elif L=='dart':out.append(p+f'final dp = List<int>.filled({size}, {val});')
  elif op=='return':
   x=expr(inst[1],L)
   if L=='r':out.append(p+f'return({x})')
   elif L=='bash':out.append(p+f'printf "%d\\n" "$(({x}))"; return 0')
   else:out.append(p+'return '+x+(';' if L in braces-{'go','swift','kotlin'} else ''))
  else:
   name=expr(inst[1],L);x=expr(inst[2],L)
   if op=='let':
    if L in ['java','c','cpp','csharp','dart']:prefix='int '
    elif L in ['js','ts']:prefix='let '
    elif L=='rust':prefix='let mut '
    elif L in ['kotlin','swift']:prefix='var '
    elif L=='bash':prefix='local '
    else:prefix=''
   else:prefix=''
   eq=':=' if L=='go' and op=='let' else '<-' if L=='r' else '='
   if L=='bash':out.append(p+prefix+name+'=$(( '+x+' ))')
   else:out.append(p+prefix+name+' '+eq+' '+x+(';' if L in braces-{'go','swift','kotlin'} else ''))
 return out
def solve_code(p,L):
 lines=[headers(L)]+emit(p['ir'],L)
 if L=='ruby':lines.append('end')
 elif L in braces or L in ['r','bash']:lines.append('}')
 if L=='cpp':lines.insert(0,'#include <vector>')
 if L=='php':lines.insert(0,'<?php')
 return '\n'.join(lines)
def generate():
 items=[]
 for p in problems:
  item={k:v for k,v in p.items() if k!='ir'}
  item['solutions']={k:solve_code(p,k) for k in languages}
  items.append(item)
 (ROOT/'dist/dsa-data.mjs').write_text('export const languages='+json.dumps(languages,ensure_ascii=False)+';\nexport const problems='+json.dumps(items,ensure_ascii=False,separators=(',',':'))+';\n')
 (ROOT/'curriculum/dsa-fixtures.json').write_text(json.dumps([{k:v for k,v in p.items() if k!='ir'} for p in problems],ensure_ascii=False,indent=2))
 print(len(problems),'problems;',len(problems)*len(languages),'language implementations')
if __name__=='__main__':generate()
