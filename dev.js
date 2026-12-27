import http from 'node:http'
import worker from './dist/server/index.js'
http.createServer(async(req,res)=>{
let r=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,...(req.method==='POST'?{body:req,duplex:'half'}:{})}))
res.writeHead(r.status,Object.fromEntries(r.headers))
if(r.body)for await(let b of r.body)res.write(b)
res.end()
}).listen(process.env.PORT||5173,'0.0.0.0')
