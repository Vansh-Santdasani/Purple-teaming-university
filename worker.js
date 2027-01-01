// Cloudflare Worker. Secrets: API_URL (OpenAI-compatible chat URL), API_KEY, MODEL, PASS, ORIGIN
export default{async fetch(req,env){
 const h={'Access-Control-Allow-Origin':env.ORIGIN,'Access-Control-Allow-Headers':'Content-Type, Authorization'};
 if(req.method==='OPTIONS')return new Response(null,{headers:h});
 if(req.method!=='POST'||!env.PASS||req.headers.get('Authorization')!=='Bearer '+env.PASS)return new Response('Denied',{status:401,headers:h});
 const raw=await req.text();if(raw.length>60000)return new Response('Too large',{status:413,headers:h});
 const{messages}=JSON.parse(raw);
 const r=await fetch(env.API_URL,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.API_KEY},body:JSON.stringify({model:env.MODEL,messages,max_tokens:1500})});
 if(!r.ok)return new Response('Upstream error',{status:502,headers:h});
 const j=await r.json();
 return Response.json({message:{content:j.choices[0].message.content}},{headers:h})}}
