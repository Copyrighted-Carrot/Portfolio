/* A small, reversible fin rig. The face and central body stay fixed. */
(function(){
  'use strict';
  const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n);};
  const rigs={
    butterflyfish:{tail:.255,pectoral:[.575,.70,.14,.17],gill:[.69,.61],dorsal:.23,lower:.79,finEnd:.79},
    clownfish:{tail:.27,pectoral:[.68,.58,.13,.17],gill:[.805,.55],dorsal:.28,lower:.73,finEnd:.78},
    'blue-tang':{tail:.28,pectoral:[.68,.55,.10,.15],gill:[.80,.55],dorsal:.26,lower:.72,finEnd:.77}
  };
  function finPoint(x,y,phase,species='butterflyfish'){
    const rig=rigs[species]||rigs.butterflyfish,[px,py,pw,ph]=rig.pectoral;
    const tail=smooth((rig.tail-x)/.22),tailBeat=Math.sin(phase);
    const pectoral=Math.max(0,1-((x-px)/pw)**2-((y-py)/ph)**2)**2;
    const dorsal=smooth((rig.dorsal-y)/.16)*smooth((x-.15)/.1)*smooth((rig.finEnd-.1-x)/.12);
    const lower=smooth((y-rig.lower)/.17)*smooth((x-.25)/.1)*smooth((rig.finEnd-x)/.12);
    const gill=Math.max(0,1-((x-rig.gill[0])/.038)**2-((y-rig.gill[1])/.13)**2)**2;
    return [x+.014*tailBeat*tail+.006*Math.sin(phase*2)*pectoral+.0008*Math.sin(phase)*gill,
      y+.016*Math.sin(phase+.45)*tail*(y-.5)*2+.012*Math.sin(phase*2+.6)*pectoral+.004*Math.sin(phase+x*8)*(dorsal-lower)];
  }
  function triangle(ctx,img,src,dst){
    const [s0,s1,s2]=src,[d0,d1,d2]=dst;
    const determinant=s0[0]*(s1[1]-s2[1])+s1[0]*(s2[1]-s0[1])+s2[0]*(s0[1]-s1[1]);
    const coefficients=(i)=>[
      (d0[i]*(s1[1]-s2[1])+d1[i]*(s2[1]-s0[1])+d2[i]*(s0[1]-s1[1]))/determinant,
      (d0[i]*(s2[0]-s1[0])+d1[i]*(s0[0]-s2[0])+d2[i]*(s1[0]-s0[0]))/determinant,
      (d0[i]*(s1[0]*s2[1]-s2[0]*s1[1])+d1[i]*(s2[0]*s0[1]-s0[0]*s2[1])+d2[i]*(s0[0]*s1[1]-s1[0]*s0[1]))/determinant
    ];
    const [a,c,e]=coefficients(0),[b,d,f]=coefficients(1);
    const centre=[(d0[0]+d1[0]+d2[0])/3,(d0[1]+d1[1]+d2[1])/3];
    // A fraction of a pixel of overlap avoids antialiasing seams.
    const clip=dst.map(p=>{const dx=p[0]-centre[0],dy=p[1]-centre[1],length=Math.hypot(dx,dy);return [p[0]+dx/length*.45,p[1]+dy/length*.45];});
    ctx.save();ctx.beginPath();ctx.moveTo(...clip[0]);ctx.lineTo(...clip[1]);ctx.lineTo(...clip[2]);ctx.closePath();ctx.clip();ctx.transform(a,b,c,d,e,f);ctx.drawImage(img,0,0);ctx.restore();
  }
  function drawPose(ctx,img,w,h,phase,species='butterflyfish'){
    const cols=18,rows=12,iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const uv=[[col/cols,row/rows],[(col+1)/cols,row/rows],[(col+1)/cols,(row+1)/rows],[col/cols,(row+1)/rows]];
      const src=uv.map(([x,y])=>[x*iw,y*ih]);
      const dst=uv.map(([x,y])=>{const p=finPoint(x,y,phase,species);return [p[0]*w,p[1]*h];});
      triangle(ctx,img,[src[0],src[1],src[2]],[dst[0],dst[1],dst[2]]);triangle(ctx,img,[src[0],src[2],src[3]],[dst[0],dst[2],dst[3]]);
    }
  }
  async function buildAtlas(img,makeCanvas,species='butterflyfish',options={}){
    const frameWidth=options.frameWidth||360,frameHeight=frameWidth*2/3,count=24,columns=6,sheet=makeCanvas(frameWidth*columns,frameHeight*4),ctx=sheet.getContext('2d');
    if(!ctx)return null;
    for(let i=0;i<count;i++){
      ctx.save();ctx.translate(i%columns*frameWidth,Math.floor(i/columns)*frameHeight);drawPose(ctx,img,frameWidth,frameHeight,i/count*Math.PI*2,species);ctx.restore();
      if(i%4===3)await new Promise(resolve=>setTimeout(resolve,0));
    }
    return {sheet,frameWidth,frameHeight,count,columns};
  }
  async function loadSprite(src,makeImage=()=>document.createElement('img')){
    for(let attempt=0;attempt<3;attempt++){
      const image=makeImage();image.decoding='async';
      try{
        await new Promise((resolve,reject)=>{
          let settled=false;
          const finish=ok=>{if(settled)return;settled=true;clearTimeout(timer);ok?resolve():reject(new Error('Sprite unavailable'));};
          const timer=setTimeout(()=>finish(false),6000);
          image.addEventListener('load',()=>finish(true),{once:true});image.addEventListener('error',()=>finish(false),{once:true});
          image.src=src+(attempt?(src.includes('?')?'&':'?')+'retry='+attempt:'');
        });
        if(image.decode)await image.decode();
        return image;
      }catch{image.removeAttribute('src');if(attempt<2)await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)));}
    }
    return null;
  }
  window.BELOW_MARINE={finPoint,drawPose,buildAtlas,loadSprite,finMotion:true};
})();
