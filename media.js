/* Shared media URL validation, used by public and admin pages. */
(function(){'use strict';
function parse(value,kind='motion'){
 const s=String(value||'').trim(); if(!s)return null;
 const ext=(s.split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i)||[])[1]?.toLowerCase();
 const img=['png','jpg','jpeg','webp','gif'], vid=['mp4','webm'];
 const allowed=kind==='image'?img:kind==='pdf'?['pdf']:[...img,...vid];
 if(/^assets\//.test(s)&&!/[\\?#%\x00-\x1f]/.test(s)&&!s.split('/').some(x=>!x||x==='.'||x==='..')&&allowed.includes(ext))return {type:img.includes(ext)?'image':ext==='pdf'?'pdf':'video',url:s};
 let u;try{u=new URL(s)}catch{return null}if(u.protocol!=='https:'||u.username||u.password)return null;
 const h=u.hostname.toLowerCase(),p=u.pathname.split('/').filter(Boolean);let id;
 if(kind==='motion'){
 if(h==='youtu.be')id=p[0];else if(['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(h)){id=p[0]==='watch'?u.searchParams.get('v'):['embed','shorts','live'].includes(p[0])?p[1]:null;}
 if(id&&/^[\w-]{11}$/.test(id))return {type:'youtube',url:'https://www.youtube.com/embed/'+id,watch:'https://www.youtube.com/watch?v='+id};
 if(['vimeo.com','www.vimeo.com','player.vimeo.com'].includes(h)){id=p[0]==='video'?p[1]:p[0];let hash=u.searchParams.get('h')||(p[0]==='video'?p[2]:p[1]);if(/^\d+$/.test(id||'')&&(!hash||/^[a-zA-Z0-9]+$/.test(hash)))return {type:'vimeo',url:'https://player.vimeo.com/video/'+id+(hash?'?h='+hash:''),watch:'https://vimeo.com/'+id+(hash?'/'+hash:'')};}
 }
 if(allowed.includes(ext))return {type:img.includes(ext)?'image':ext==='pdf'?'pdf':'video',url:u.href};return null;
}
window.PortfolioMedia={parse};})();
