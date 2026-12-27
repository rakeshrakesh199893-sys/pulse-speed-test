import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(code)
for(let cap of [5,30,100,300]) for(let up of [false,true]){
let now=0,free=0,queue=[],total=0
const probe=n=>new Promise(resolve=>{
 total+=n
 const start=now
 free=Math.max(now+40,free)+n*.008/cap
 queue.push({at:free,done:()=>resolve(now-start)})
})
const measure=new Function('performance','probe','controller',code.slice(code.indexOf('async function measure'),code.indexOf('const cells='))+';return measure')({now:()=>now},probe,new AbortController())
let result=measure(up,()=>{})
while(queue.length){
let x=queue.shift();now=x.at;x.done();await new Promise(r=>setImmediate(r))
}
let rate=await result
console.log(cap,up?'upload':'download',rate.toFixed(2),total)
assert(rate<=cap && rate>cap*.9)
assert(total<=(up?32:64)*1048576)
}
