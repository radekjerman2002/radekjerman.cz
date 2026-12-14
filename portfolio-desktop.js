const D={"s01":"/d-s01.webp","s02":"/d-s02.webp","s03":"/d-s03.webp","s04":"/d-s04.webp","s05":"/d-s05.webp","s06":"/d-s06.webp","s07":"/d-s07.webp","s08":"/d-s08.webp","s09":"/d-s09.webp","s10":"/d-s10.webp","s11":"/d-s11.webp","s12":"/d-s12.webp","s13":"/d-s13.webp","s14":"/d-s14.webp","s15":"/d-s15.webp","s16":"/d-s16.webp","s17":"/d-s17.webp","s18":"/d-s18.webp","s19":"/d-s19.webp","s20":"/d-s20.webp","s21":"/d-s21.webp","s22":"/d-s22.webp","s23":"/d-s23.webp","s24":"/d-s24.webp","s25":"/d-s25.webp","s26":"/d-s26.webp","s27":"/d-s27.webp","s28":"/d-s28.webp","s29":"/d-s29.webp","s30":"/d-s30.webp","s31":"/d-s31.webp","s32":"/d-s32.webp","s33":"/d-s33.webp","p01":"/p01.webp","t01":"/d-t01.webp","p02":"/p02.webp","t02":"/d-t02.webp","p03":"/p03.webp","t03":"/d-t03.webp","p04":"/p04.webp","t04":"/d-t04.webp","p05":"/p05.webp","t05":"/d-t05.webp","p06":"/p06.webp","t06":"/d-t06.webp","p07":"/p07.webp","t07":"/d-t07.webp","p08":"/p08.webp","t08":"/d-t08.webp","p09":"/p09.webp","t09":"/d-t09.webp","p10":"/p10.webp","t10":"/d-t10.webp","p11":"/p11.webp","t11":"/d-t11.webp","p12":"/p12.webp","t12":"/d-t12.webp","p13":"/p13.webp","t13":"/d-t13.webp","p14":"/p14.webp","t14":"/d-t14.webp","p15":"/p15.webp","t15":"/d-t15.webp","p16":"/p16.webp","t16":"/d-t16.webp","p17":"/p17.webp","t17":"/d-t17.webp","p18":"/p18.webp","t18":"/d-t18.webp","p19":"/p19.webp","t19":"/d-t19.webp","p20":"/p20.webp","t20":"/d-t20.webp","p21":"/p21.webp","t21":"/d-t21.webp","p22":"/p22.webp","t22":"/d-t22.webp","p23":"/p23.webp","t23":"/d-t23.webp","p24":"/p24.webp","t24":"/d-t24.webp","p25":"/p25.webp","t25":"/d-t25.webp","p26":"/p26.webp","t26":"/d-t26.webp","p27":"/p27.webp","t27":"/d-t27.webp","p28":"/p28.webp","t28":"/d-t28.webp","p29":"/p29.webp","t29":"/d-t29.webp","p30":"/p30.webp","t30":"/d-t30.webp","p31":"/p31.webp","t31":"/d-t31.webp","p32":"/p32.webp","t32":"/d-t32.webp","p33":"/p33.webp","t33":"/d-t33.webp"};
(()=>{
const q=s=>document.querySelector(s),R=document.documentElement,B=document.body,N=33,Z=n=>String(n+1).padStart(2,"0");
const stage=q(".stage"),track=q(".track"),grid=q(".grid"),lb=q(".lb"),ct=q("#ct"),tg=q("#vw"),sv=q("#sv"),amb=[...document.querySelectorAll(".amb img")];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
track.innerHTML=Array.from({length:N},(_,k)=>`<figure class="pg" data-i="${k}"><img src="${D["s"+Z(k)]}" alt="Page ${k+1}" decoding="async" draggable="false"><img class="rf" src="${D["s"+Z(k)]}" alt="" aria-hidden="true" decoding="async" draggable="false"></figure>`).join("");
grid.innerHTML=Array.from({length:N},(_,k)=>`<button class="tile" data-i="${k}" style="--d:${Math.min(k,18)}" aria-label="Page ${k+1}"><span class="im"><img src="${D["t"+Z(k)]}" alt="" loading="lazy"></span><span class="n">${Z(k)}</span></button>`).join("");
const pg=[...track.children],tiles=[...grid.children];
const tint=document.createElement("div");tint.className="tint";B.insertBefore(tint,B.firstChild);
const tintUp=()=>{const c=pg[idx<0?0:idx].style.getPropertyValue("--c");if(c)tint.style.setProperty("--tc",`color-mix(in srgb,${c} 5%,transparent)`)};
const pr=document.createElement("div");pr.className="pr";pr.innerHTML="<i></i>";B.appendChild(pr);const prI=pr.firstChild;

let pitch=1,vw=innerWidth,cur=0,tgt=0,raf=0,last=0,idx=-1,drag=null,moved=false,snapT=0,gStart=null,ambI=0;
const max=()=>(N-1)*pitch,cl=x=>Math.max(0,Math.min(max(),x)),at=()=>Math.round(tgt/pitch);
let SH=0;
const size=()=>{const m=innerWidth<=700,top=m?56:0,H=innerHeight-top;
  let h=m?Math.min(H-220,(innerWidth-56)*1.25):Math.min(Math.round(innerHeight*.78),(innerWidth-48)*1.25);
  const dpr=devicePixelRatio||1;const w=4*Math.floor(Math.min(h*.84,1900/dpr)*.8/4);h=w*1.25;
  const pt=m?Math.round((H-h-70)/2)-Math.round(H*.02):Math.round((innerHeight-h)*.4);
  track.style.alignItems="flex-start";track.style.paddingInline=Math.round((innerWidth-w)/2)+"px";track.style.paddingBottom="0";track.style.paddingTop=(pt+8)+"px";
  const room=Math.max(40,innerHeight-top-(pt+h)-6);
  stage.style.setProperty('--rm',Math.min(24,Math.round(room/h*1000)/10)+'%');
  stage.style.setProperty('--gap',(m?48:Math.round(Math.max(56,Math.min(180,innerWidth*.09))))+'px');
  stage.style.setProperty('--w',w+'px');stage.style.setProperty('--h',h+'px')};
const measure=()=>{size();vw=innerWidth;pitch=pg[1].offsetLeft-pg[0].offsetLeft||1};

const mark=k=>{
  idx=k;
  pg.forEach((e,n)=>{const dd=Math.abs(n-k),im=e.firstChild;let want=im.dataset.q||"s";if(dd<=2)want="p";else if(dd>=4)want="s";if((im.dataset.q||"s")!==want){im.src=D[want+Z(n)];im.dataset.q=want}});
  pg.forEach((e,n)=>e.classList.toggle("cur",n==k));
  tiles.forEach((e,n)=>e.classList.toggle("cur",n==k));
  ct.innerHTML=`<b>${Z(k)}</b> / ${N}`;
  if(!calm&&ct.firstChild.animate)ct.firstChild.animate([{transform:"translateY(55%)",opacity:0},{transform:"none",opacity:1}],{duration:700,easing:"cubic-bezier(.22,.7,.2,1)"});
  tintUp();
  ambI^=1;amb[ambI].src=D["t"+Z(k)];amb.forEach((a,n)=>a.classList.toggle("on",n==ambI));
  try{history.replaceState(null,"","#"+(k+1))}catch(e){}
};
const render=()=>{
  {const r=devicePixelRatio||1;track.style.transform=`translate3d(${-Math.round(cur*r)/r}px,0,0)`;const mm=max();prI.style.transform=`scaleX(${(.04+.96*(mm?cur/mm:0)).toFixed(4)})`}
  let b=0,bd=1e9;
  for(let k=0;k<N;k++){
    const d=Math.abs(k*pitch-cur)/pitch;
    if(d<bd){bd=d;b=k}
    const e=pg[k],t=Math.min(1,d);
    e.style.opacity=(.12+.88*Math.pow(1-t,1.6)).toFixed(3);
    e.style.transform='translateY(-8px)';
    e.style.setProperty("--g",Math.max(0,1-d*1.15).toFixed(3));
  }
  if(b!==idx)mark(b);
};
const tick=ts=>{
  raf=0;
  const dt=Math.min(50,ts-(last||ts-16.7));last=ts;
  const base=calm?1:drag?.32:.065;
  cur+=(tgt-cur)*(1-Math.pow(1-base,dt/16.7));
  if(Math.abs(tgt-cur)<.2)cur=tgt;
  render();
  if(cur!==tgt)raf=requestAnimationFrame(tick);else last=0;
};
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const go=(k,smooth=true)=>{k=Math.max(0,Math.min(N-1,k));tgt=k*pitch;if(smooth)kick();else{cur=tgt;render()}};

/* wheel / trackpad: slow, eased, snaps to the nearest page */
const settle=()=>{
  snapT=0;
  const base=gStart==null?idx:gStart,dx=tgt-base*pitch;
  let k=Math.round(tgt/pitch);
  if(k==base&&Math.abs(dx)>pitch*.06)k=base+Math.sign(dx);
  gStart=null;go(k);
};
addEventListener("wheel",e=>{
  if(B.classList.contains("ovo")||lb.classList.contains("show"))return;
  e.preventDefault();
  const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  const v=(e.deltaMode==1?d*32:d)*.9;
  if(gStart==null)gStart=idx;
  tgt=cl(tgt+Math.max(-110,Math.min(110,v)));
  kick();clearTimeout(snapT);snapT=setTimeout(settle,120);
},{passive:false});

/* drag / swipe */
stage.addEventListener("pointerdown",e=>{
  if(e.button)return;
  drag={x:e.clientX,t:tgt,id:e.pointerId,base:at(),vx:0,lx:e.clientX,lt:performance.now()};moved=false;
});
addEventListener("pointermove",e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x;
  if(!moved&&Math.abs(dx)>6){moved=true;try{stage.setPointerCapture(drag.id)}catch(_){}stage.classList.add("grab");clearTimeout(snapT);gStart=null}
  if(!moved)return;
  const n=performance.now(),dt=Math.max(1,n-drag.lt);
  drag.vx=.75*drag.vx+.25*((e.clientX-drag.lx)/dt);drag.lx=e.clientX;drag.lt=n;
  tgt=cl(drag.t-dx);kick();
});
const end=()=>{
  if(!drag)return;
  const d=drag;drag=null;stage.classList.remove("grab");
  if(!moved)return;
  const proj=cl(tgt-d.vx*220);
  let k=Math.round(proj/pitch);
  if(k==d.base&&Math.abs(tgt-d.base*pitch)>pitch*.12)k=d.base+Math.sign(tgt-d.base*pitch);
  go(k);
};
addEventListener("pointerup",end);addEventListener("pointercancel",end);

stage.addEventListener("click",e=>{
  if(moved){moved=false;return}
  const f=e.target.closest(".pg");if(!f)return;
  const k=+f.dataset.i;
  if(k!=idx)return go(k);
  lb.firstChild.src=D["p"+Z(k)];lb.classList.add("show");
});
const lbShow=n=>{n=Math.max(0,Math.min(N-1,n));if(n!==idx)go(n,false);const im=lb.firstChild;im.style.opacity=0;im.src=D["p"+Z(n)];(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>{im.style.opacity=1})};
lb.onclick=()=>lb.classList.remove("show");

/* overview */
const view=all=>{
  B.classList.toggle("ovo",all);tg.setAttribute("aria-pressed",all);sv.setAttribute("aria-pressed",!all);
  if(all)tiles[idx].scrollIntoView({block:"center"});else stage.focus({preventScroll:true});
};
tg.onclick=()=>view(true);sv.onclick=()=>view(false);
const flip=b=>{
  const k=+b.dataset.i;
  if(calm){go(k,false);view(false);return}
  const im=b.querySelector(".im"),from=im.getBoundingClientRect();
  B.classList.add("hold");go(k,false);
  const src=pg[k].firstChild,to=src.getBoundingClientRect();
  const c=new Image();c.className="fl";c.src=src.src;
  c.style.cssText=`left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
  B.appendChild(c);im.style.visibility="hidden";
  view(false);
  requestAnimationFrame(()=>{
    c.classList.add("lift");
    const a=c.animate([{left:from.left+"px",top:from.top+"px",width:from.width+"px",height:from.height+"px"},{left:to.left+"px",top:to.top+"px",width:to.width+"px",height:to.height+"px"}],{duration:900,easing:"cubic-bezier(.22,.7,.2,1)",fill:"forwards"});
    a.onfinish=()=>{B.classList.add("nt");B.classList.remove("hold");c.remove();im.style.visibility="";requestAnimationFrame(()=>requestAnimationFrame(()=>B.classList.remove("nt")))};
  });
};
grid.onclick=e=>{const b=e.target.closest(".tile");if(b)flip(b)};
q(".logo").onclick=e=>{e.preventDefault();view(false);go(0)};
q("#th").onclick=()=>{const t=R.dataset.theme=="light"?"dark":"light";R.dataset.theme=t;try{localStorage.setItem("pf-th",t)}catch(e){}};

/* keyboard */
addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key,ovo=B.classList.contains("ovo"),lbo=lb.classList.contains("show");
  if(k=="Escape"){if(lbo)lb.classList.remove("show");else if(ovo)view(false);return}
  if(lbo&&(k=="ArrowRight"||k=="ArrowLeft")){lbShow(idx+(k=="ArrowRight"?1:-1));e.preventDefault();return}
  if(lbo||ovo)return;
  if(k=="ArrowRight"||k=="ArrowDown"||k=="PageDown"||(k==" "&&!e.shiftKey&&e.target.tagName!="BUTTON"))go(at()+1);
  else if(k=="ArrowLeft"||k=="ArrowUp"||k=="PageUp"||(k==" "&&e.shiftKey))go(at()-1);
  else if(k=="Home")go(0);else if(k=="End")go(N-1);
  else return;
  e.preventDefault();
});
addEventListener("resize",()=>{measure();const k=idx<0?0:idx;go(k,false)});

/* idle chrome (mouse only) + first-visit hint */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
  let it=0;
  const wake=()=>{B.classList.remove("idle");clearTimeout(it);it=setTimeout(()=>{if(!B.classList.contains("ovo")&&!lb.classList.contains("show"))B.classList.add("idle")},3800)};
  ["pointermove","keydown","wheel","pointerdown"].forEach(t=>addEventListener(t,wake,{passive:true}));wake();
}
const ht=document.createElement("div");ht.className="ht";ht.textContent="Scroll or drag";B.appendChild(ht);
let hd=0;const hintOff=()=>{hd=1;B.classList.remove("hint")};
["pointerdown","wheel","keydown"].forEach(t=>addEventListener(t,hintOff,{passive:true,once:true}));

/* init */
measure();
go(Math.max(0,Math.min(N-1,(parseInt(location.hash.slice(1))||1)-1)),false);
stage.focus({preventScroll:true});
pg.forEach((e,n)=>e.style.setProperty("--rd",Math.min(8,Math.abs(n-idx))));
const intro=document.createElement("div");intro.className="in";intro.innerHTML=q(".logo svg").outerHTML;B.appendChild(intro);
const lg=intro.firstChild;
lg.insertAdjacentHTML("afterbegin",'<defs><mask id="lgm" maskUnits="userSpaceOnUse" x="-80" y="-80" width="560" height="510"><path class="mk" d="M43.8 348.19V174C43.8 110 75 43.8 158 43.8H300" fill="none" stroke="#fff" stroke-width="130" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></mask></defs>');
lg.querySelectorAll("path:not(.mk)").forEach(p=>p.setAttribute("mask","url(#lgm)"));
const place=()=>{let cx=innerWidth/2,cy=innerHeight/2,w=34;if(idx===0){const r=pg[0].firstChild.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height*.4995;w=r.width*392/1620}const h=w*348.19/392;lg.style.cssText=`left:${cx-w/2}px;top:${cy-h/2}px;width:${w}px;height:${h}px`};place();addEventListener("resize",place);
const start=()=>{if(B.classList.contains("rd"))return;intro.classList.add("done");B.classList.add("rd");setTimeout(()=>B.classList.add("rv"),3400);setTimeout(()=>{if(!hd)B.classList.add("hint")},2600);setTimeout(hintOff,10000);setTimeout(()=>intro.remove(),1500)};
const st=setTimeout(start,calm?0:2200);
["pointerdown","wheel","keydown"].forEach(t=>addEventListener(t,()=>{clearTimeout(st);start()},{once:true,passive:true}));

/* backlight colour per page, sampled from the thumbnail */
const cv=document.createElement("canvas");cv.width=cv.height=16;
const cx=cv.getContext("2d",{willReadFrequently:true});
const sample=k=>{
  const im=new Image();
  im.onload=()=>{
    try{
      cx.clearRect(0,0,16,16);cx.drawImage(im,0,0,16,16);
      const d=cx.getImageData(0,0,16,16).data;let r=0,g=0,b=0,w=0;
      for(let p=0;p<d.length;p+=4){
        const R_=d[p],G=d[p+1],Bl=d[p+2],mx=Math.max(R_,G,Bl),mn=Math.min(R_,G,Bl),l=(mx+mn)/510,s=mx?(mx-mn)/mx:0;
        const wt=(.08+s*s*3)*Math.max(.1,1-Math.abs(l-.5)*1.5);
        r+=R_*wt;g+=G*wt;b+=Bl*wt;w+=wt;
      }
      r/=w;g/=w;b/=w;
      const m=(r+g+b)/3,c=v=>Math.max(0,Math.min(255,Math.round(m+(v-m)*1.4)));
      pg[k].style.setProperty("--c",`rgb(${c(r)},${c(g)},${c(b)})`);if(k===idx)tintUp();
    }catch(e){}
  };
  im.src=D["t"+Z(k)];
};
for(let k=0;k<N;k++)sample(k);
})();
