const headers={'Cache-Control':'no-store, no-transform','Content-Type':'application/octet-stream'}
export default {async fetch(req){
const u=new URL(req.url)
if(u.pathname==='/probe'){
if(req.method==='POST'){
let total=0
const reader=req.body?.getReader()
while(reader){let {done,value}=await reader.read();if(done)break;total+=value.length;if(total>4194304)return new Response(null,{status:413})}
return new Response(String(total),{headers})
}
let n=Number(u.searchParams.get('n'))
if(!Number.isInteger(n)||n<0||n>8388608)return new Response(null,{status:400})
let data=new Uint8Array(n)
for(let i=0;i<n;i+=65536)crypto.getRandomValues(data.subarray(i,i+65536))
return new Response(data,{headers})
}
return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8'}})
}}
