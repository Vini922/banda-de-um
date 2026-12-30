/* Google Drive: guarda projetos e vídeos na pasta "Banda de Um".
   Permissão drive.file: o app só enxerga os arquivos que ele mesmo criou.
   Para ativar para todos, cole o ID do cliente OAuth abaixo (é público; nunca coloque a chave secreta). */
const DRIVE_CLIENT_ID='';
const Drive=(()=>{
 const API='https://www.googleapis.com/drive/v3/files',UP='https://www.googleapis.com/upload/drive/v3/files',FOLDER='application/vnd.google-apps.folder';
 let tok=null,exp=0,client=null,cid='',lib;
 const load=()=>lib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>{lib=null;s.remove();no(Error('Sem conexão com o Google.'))};document.head.append(s)});
 const setup=async id=>{if(!id)return;await load();if(cid!==id){cid=id;tok=null;client=google.accounts.oauth2.initTokenClient({client_id:id,scope:'https://www.googleapis.com/auth/drive.file',callback(){}})}};
 /* chamar direto de um toque: o Google abre uma janela de login */
 const auth=()=>new Promise((ok,no)=>{if(tok&&Date.now()<exp)return ok();if(!client)return no(Error('O login do Google ainda não carregou. Tente de novo.'));
  client.callback=r=>{if(r.error||!r.access_token)return no(Error('O Google não autorizou o acesso.'));if(!google.accounts.oauth2.hasGrantedAllScopes(r,'https://www.googleapis.com/auth/drive.file'))return no(Error('Marque a permissão do Drive na tela do Google.'));tok=r.access_token;exp=Date.now()+(r.expires_in-90)*1000;ok()};
  client.error_callback=e=>no(Error(e?.type==='popup_closed'?'Login cancelado.':'A janela de login do Google não abriu.'));client.requestAccessToken({prompt:''})});
 const req=async(url,o={},n=0)=>{let r;try{r=await fetch(url,{...o,headers:{...o.headers,Authorization:'Bearer '+tok}})}catch(e){if(n<3){await new Promise(z=>setTimeout(z,800*2**n));return req(url,o,n+1)}throw Error('A conexão com o Drive caiu.')}
  if(r.ok||r.status===308)return r;if(r.status===401){tok=null;throw Error('O login do Google venceu. Toque de novo para continuar de onde parou.')}
  if((r.status===429||r.status>=500)&&n<3){await new Promise(z=>setTimeout(z,800*2**n));return req(url,o,n+1)}
  const j=await r.json().catch(()=>null),w=j?.error?.errors?.[0]?.reason;throw Error(w==='storageQuotaExceeded'?'O seu Google Drive está sem espaço.':'O Drive recusou o pedido ('+r.status+').')};
 const J={'Content-Type':'application/json; charset=UTF-8'},esc=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
 const find=async(props,parent)=>{let q='trashed=false'+(parent?` and '${esc(parent)}' in parents`:'');for(const k in props)q+=` and appProperties has { key='${k}' and value='${esc(props[k])}' }`;const out=[];let t='';do{const r=await(await req(API+'?'+new URLSearchParams({q,pageSize:'200',fields:'nextPageToken,files(id,name,size,appProperties)',...(t?{pageToken:t}:{})}))).json();out.push(...r.files);t=r.nextPageToken}while(t);return out};
 const folder=async(name,props,parent)=>{const f=(await find(props,parent))[0];if(f){if(f.name!==name)await req(API+'/'+f.id,{method:'PATCH',headers:J,body:JSON.stringify({name})});return f.id}return(await(await req(API+'?fields=id',{method:'POST',headers:J,body:JSON.stringify({name,mimeType:FOLDER,appProperties:props,...(parent?{parents:[parent]}:{})})})).json()).id};
 const root=()=>folder('Banda de Um',{bdu:'raiz'});
 /* envio em blocos de 8 MB, com retomada */
 const put=async(blob,name,props,parent,id,prog)=>{const type=blob.type||'application/octet-stream';const s=await req((id?UP+'/'+id:UP)+'?uploadType=resumable&fields=id',{method:id?'PATCH':'POST',headers:{...J,'X-Upload-Content-Type':type,'X-Upload-Content-Length':String(blob.size)},body:JSON.stringify({name,appProperties:props,...(id?{}:{parents:[parent]})})}),url=s.headers.get('Location');if(!url)throw Error('O Drive não abriu o envio.');
  const N=8*1024*1024;let o=0,fail=0;while(true){const e=Math.min(blob.size,o+N);let r;try{r=await fetch(url,{method:'PUT',headers:{'Content-Range':blob.size?`bytes ${o}-${e-1}/${blob.size}`:'bytes */0'},body:blob.slice(o,e)});if(r.status>=500)throw 0}catch{if(++fail>4)throw Error('A conexão com o Drive caiu durante o envio.');await new Promise(z=>setTimeout(z,800*2**fail));try{r=await fetch(url,{method:'PUT',headers:{'Content-Range':`bytes */${blob.size}`}})}catch{continue}if(r.status>=500)continue;if(r.status===308){const h=r.headers.get('Range');o=h?+h.split('-')[1]+1:0;continue}}
   if(r.ok){prog?.(blob.size);return(await r.json()).id}if(r.status!==308)throw Error('O Drive recusou o envio ('+r.status+').');fail=0;const h=r.headers.get('Range');o=h?+h.split('-')[1]+1:e;prog?.(o)}};
 const get=async id=>(await req(API+'/'+id+'?alt=media')).blob();
 const wav=(pcm,rate,ch=1)=>{const h=new DataView(new ArrayBuffer(44)),w=(o,s)=>[...s].forEach((c,i)=>h.setUint8(o+i,c.charCodeAt(0))),n=pcm.byteLength;w(0,'RIFF');h.setUint32(4,36+n,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,ch,true);h.setUint32(24,rate,true);h.setUint32(28,rate*2*ch,true);h.setUint16(32,2*ch,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,n,true);return new Blob([h,pcm],{type:'audio/wav'})};
 return{setup,auth,ready:()=>!!client,find,folder,root,put,get,wav}})();
