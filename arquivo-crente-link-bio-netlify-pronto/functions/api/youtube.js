const CHANNEL_ID='UCRvl92NpytYWQ9JAfPmCeQA';
const FALLBACK_METRICS={subscribers:'7,83 MIL+',videos:'249+'};
function fmtDate(iso){try{return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(iso))}catch(e){return ''}}
function json(data){return new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json','Cache-Control':'public, max-age=300, s-maxage=3600'}})}
async function fromApi(key){
 const ch=await fetch('https://www.googleapis.com/youtube/v3/channels?part=statistics,contentDetails&id='+CHANNEL_ID+'&key='+key).then(r=>r.json());
 const item=ch.items&&ch.items[0]; if(!item) throw new Error('channel');
 const stats=item.statistics||{}; const subs=Number(stats.subscriberCount||0); const vids=Number(stats.videoCount||0);
 const metrics={subscribers:subs>=1000?(subs/1000).toFixed(2).replace('.',',')+' MIL+':String(subs),videos:vids?String(vids)+'+':FALLBACK_METRICS.videos};
 const uploads=item.contentDetails.relatedPlaylists.uploads;
 const pl=await fetch('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=1&playlistId='+uploads+'&key='+key).then(r=>r.json());
 const s=pl.items[0].snippet; const id=s.resourceId.videoId;
 const vd=await fetch('https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id='+id+'&key='+key).then(r=>r.json());
 const iso=(vd.items[0]&&vd.items[0].contentDetails.duration)||''; const m=iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
 const dur=m?((m[1]?m[1]+':':'')+String(m[2]||0).padStart(m[1]?2:1,'0')+':'+String(m[3]||0).padStart(2,'0')):'';
 return {success:true,metrics,latestVideo:{id,title:s.title,thumbnail:'https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg',publishedAt:s.publishedAt,publishedAtFormatted:fmtDate(s.publishedAt),duration:dur,description:(s.description||'').slice(0,180)+'...',link:'https://www.youtube.com/watch?v='+id}};
}
async function fromRss(){
 const xml=await fetch('https://www.youtube.com/feeds/videos.xml?channel_id='+CHANNEL_ID).then(r=>r.text());
 const entry=xml.split('<entry>')[1]||'';
 const pick=(re)=>{const m=entry.match(re);return m?m[1]:''};
 const id=pick(/<yt:videoId>([^<]+)<\/yt:videoId>/); if(!id) throw new Error('rss');
 const title=pick(/<title>([^<]+)<\/title>/).replace(/&amp;/g,'&');
 const publishedAt=pick(/<published>([^<]+)<\/published>/);
 const desc=pick(/<media:description>([^<]*)<\/media:description>/);
 return {success:true,metrics:FALLBACK_METRICS,latestVideo:{id,title,thumbnail:'https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg',publishedAt,publishedAtFormatted:fmtDate(publishedAt),duration:'',description:desc.slice(0,180)+'...',link:'https://www.youtube.com/watch?v='+id}};
}
export async function onRequestGet(context){
 try{ if(context.env&&context.env.YOUTUBE_API_KEY) return json(await fromApi(context.env.YOUTUBE_API_KEY)); }catch(e){}
 try{ return json(await fromRss()); }catch(e){ return json({success:false,error:'youtube_unavailable'}); }
}
