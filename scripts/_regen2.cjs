const sharp=require('sharp'),fs=require('fs'),path=require('path');
const SRC='public/products/_original',OUT='public/packshots',SIZE=2000,MAX=1650;
const med=(a)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)]};
const dist=(a,b,c,d,e,f)=>{const dr=a-d,dg=b-e,db=c-f;return Math.sqrt(dr*dr+dg*dg+db*db)};
async function processOne(file){
  const slug=path.basename(file).replace(/\.(jpe?g|png)$/i,'');
  const src=path.join(SRC,file);
  const {data,info}=await sharp(src).flatten({background:'#ffffff'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const W=info.width,H=info.height,C=info.channels;
  const rs=[],gs=[],bs=[];
  const ring=3;
  for(let x=0;x<W;x++){for(const y of [ring,H-1-ring]){const i=(y*W+x)*C;rs.push(data[i]);gs.push(data[i+1]);bs.push(data[i+2])}}
  for(let y=0;y<H;y++){for(const x of [ring,W-1-ring]){const i=(y*W+x)*C;rs.push(data[i]);gs.push(data[i+1]);bs.push(data[i+2])}}
  const bg=[med(rs),med(gs),med(bs)];
  let spread=0; for(let k=0;k<rs.length;k++) spread+=dist(rs[k],gs[k],bs[k],bg[0],bg[1],bg[2]); spread/=rs.length;
  const tol=Math.max(14,Math.min(58,12+spread*2.4));
  const mask=new Uint8Array(W*H); const stack=new Int32Array(W*H); let sp=0;
  const push=(p)=>{if(mask[p])return;const i=p*C;if(dist(data[i],data[i+1],data[i+2],bg[0],bg[1],bg[2])>tol)return;mask[p]=1;stack[sp++]=p};
  for(let x=0;x<W;x++){push(x);push((H-1)*W+x)} for(let y=0;y<H;y++){push(y*W);push(y*W+W-1)}
  while(sp>0){const p=stack[--sp];const x=p%W,y=(p-x)/W;if(x>0)push(p-1);if(x<W-1)push(p+1);if(y>0)push(p-W);if(y<H-1)push(p+W)}
  const rgba=Buffer.alloc(W*H*4); let minX=W,minY=H,maxX=-1,maxY=-1,removed=0;
  for(let p=0;p<W*H;p++){const i=p*C,o=p*4;rgba[o]=data[i];rgba[o+1]=data[i+1];rgba[o+2]=data[i+2];if(mask[p]){rgba[o+3]=0;removed++}else{rgba[o+3]=255;const x=p%W,y=(p-x)/W;if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y}}
  if(maxX<0){minX=0;minY=0;maxX=W-1;maxY=H-1}
  const bw=Math.max(1,maxX-minX+1),bh=Math.max(1,maxY-minY+1);
  const subject=await sharp(rgba,{raw:{width:W,height:H,channels:4}}).extract({left:minX,top:minY,width:bw,height:bh}).resize({width:MAX,height:MAX,fit:'inside',kernel:'lanczos3'}).sharpen({sigma:0.6}).png().toBuffer({resolveWithObject:true});
  const sw=subject.info.width,sh=subject.info.height;
  const left=Math.round((SIZE-sw)/2),top=Math.round((SIZE-sh)/2-SIZE*0.015);
  const shadow=Buffer.from('<svg width="'+SIZE+'" height="'+SIZE+'" xmlns="http://www.w3.org/2000/svg"><defs><filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="'+Math.round(SIZE*0.016)+'"/></filter></defs><ellipse cx="'+(left+sw/2)+'" cy="'+(top+sh-SIZE*0.012)+'" rx="'+(sw*0.46)+'" ry="'+Math.max(14,sh*0.026)+'" fill="#0b1a14" opacity="0.2" filter="url(#b)"/></svg>');
  const out=path.join(OUT,slug+'.jpg');
  await sharp({create:{width:SIZE,height:SIZE,channels:3,background:'#ffffff'}}).composite([{input:shadow,top:0,left:0,blend:'over'},{input:subject.data,top,left,blend:'over'}]).flatten({background:'#ffffff'}).jpeg({quality:92,chromaSubsampling:'4:4:4',mozjpeg:true}).toFile(out);
  console.log(slug,'->',sw+'x'+sh,'on 2000x2000');
}
(async()=>{ for(const f of ['blue-riband.jpg','munch.jpg']) await processOne(f); console.log('done'); })();
