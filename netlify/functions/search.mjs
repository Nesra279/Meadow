export default async (request) => {
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
  if(request.method!=='GET')return json({error:'Method not allowed'},405);
  const q=new URL(request.url).searchParams.get('q')?.trim();
  if(!q||q.length>250)return json({error:'Enter a search of 1 to 250 characters'},400);
  const key=process.env.BRAVE_SEARCH_API_KEY;
  if(!key)return json({error:'Search API key not configured'},503);
  async function search(query,count){
    const url=new URL('https://api.search.brave.com/res/v1/web/search');
    url.search=new URLSearchParams({q:query,count:String(count),safesearch:'moderate',text_decorations:'false'});
    const r=await fetch(url,{headers:{Accept:'application/json','X-Subscription-Token':key},signal:AbortSignal.timeout(8000)});
    if(!r.ok)throw Error('Search provider unavailable');
    const d=await r.json();return (d.web?.results||[]).map(x=>({title:x.title,url:x.url,description:x.description||''}));
  }
  try{
    const web=await search(q,12);let thoughts=[],warning='';
    try{thoughts=await search(`(${q}) (site:medium.com OR site:substack.com)`,12);thoughts=thoughts.filter(x=>{try{const h=new URL(x.url).hostname;return ['medium.com','substack.com'].some(d=>h===d||h.endsWith('.'+d))}catch{return false}})}catch{warning='Web results loaded. Essay search is temporarily unavailable.'}
    return json({web,thoughts,warning});
  }catch{return json({error:'Search temporarily unavailable'},502)}
};
