"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {FRAME_COUNT,frameSrc,frameAt,STAGES,stageOpacity} from "@/lib/frames";

const N = FRAME_COUNT;
const src = frameSrc;
const opacity = stageOpacity;

export default function Hero(){
  const section=useRef<HTMLDivElement>(null),wrap=useRef<HTMLDivElement>(null),cv=useRef<HTMLCanvasElement>(null);
  const els=useRef<(HTMLDivElement|null)[]>([]);
  const [reduced,setReduced]=useState<boolean|null>(null);
  useEffect(()=>{setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)},[]);

  useEffect(()=>{
    if(reduced!==false)return;
    gsap.registerPlugin(ScrollTrigger);
    const canvas=cv.current!,ctx=canvas.getContext("2d",{alpha:false})!;
    const imgs:(HTMLImageElement|null)[]=new Array(N+1).fill(null);
    let target=0,cur=0,drawn=-1,raf=0,dead=false,ready=false,mobile=false;
    const resize=()=>{const r=wrap.current!.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);
      canvas.width=r.width*d;canvas.height=r.height*d;mobile=r.width<768;drawn=-1;};
    const nearest=(f:number)=>{for(let k=0;k<N;k++){const a=imgs[f-k],b=imgs[f+k];if(a)return a;if(b)return b;}return null;};
    const draw=(f:number)=>{const im=nearest(f);if(!im)return;
      const cw=canvas.width,ch=canvas.height,iw=im.naturalWidth,ih=im.naturalHeight;
      const s=mobile?Math.max(cw/iw,ch/ih):Math.min(cw/iw,ch/ih); // contain on desktop, filled crop on mobile
      ctx.fillStyle="#080706";ctx.fillRect(0,0,cw,ch);
      ctx.drawImage(im,(cw-iw*s)/2,(ch-ih*s)/2,iw*s,ih*s);
      if(!ready){ready=true;canvas.style.opacity="1";}};
    // progressive loading: coarse stride first, then fill in
    const order:number[]=[];const seen=new Set<number>();
    for(const st of [24,8,4,2,1])for(let i=1;i<=N;i+=st)if(!seen.has(i)){seen.add(i);order.push(i);}
    if(!seen.has(N))order.push(N);
    let q=0;const worker=async()=>{while(!dead&&q<order.length){const i=order[q++];const im=new Image();im.src=src(i);
      try{await im.decode();imgs[i]=im;}catch{}}};
    for(let w=0;w<6;w++)worker();
    const tick=()=>{cur+=(target-cur)*.1;if(Math.abs(target-cur)<1e-4)cur=target;
      const f=Math.max(1,Math.min(N,Math.round(frameAt(cur))));
      if(f!==drawn||!ready){drawn=f;draw(f);}
      STAGES.forEach((s,i)=>{const el=els.current[i];if(!el)return;const o=opacity(cur,s.a,s.b,i===0,i===STAGES.length-1);
        el.style.opacity=String(o);el.style.pointerEvents=o>.5?"auto":"none";});
      raf=requestAnimationFrame(tick);};
    resize();addEventListener("resize",resize);raf=requestAnimationFrame(tick);
    const st=ScrollTrigger.create({trigger:section.current,start:"top top",end:"bottom bottom",onUpdate:s=>{target=s.progress;}});
    return()=>{dead=true;cancelAnimationFrame(raf);removeEventListener("resize",resize);st.kill();};
  },[reduced]);

  if(reduced===true) return (
    <section className="relative h-[100svh] overflow-hidden bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src(106)} alt="PRADA perfume bottle on black marble" className="absolute inset-0 h-full w-full object-contain"/>
      <div className="absolute inset-x-0 bottom-[10svh] px-6 text-center">
        <p className="label mb-4">The Art of Fragrance</p>
        <h1 className="font-serif text-4xl font-light italic md:text-6xl">An invisible signature.</h1>
      </div>
    </section>);

  return (
    <section ref={section} className="relative h-[400vh] bg-ink" aria-label="The fragrance story">
      <div className="sticky top-0 flex h-[100svh] flex-col bg-ink md:block">
        <div ref={wrap} className="relative h-[60svh] w-full md:absolute md:inset-0 md:h-full">
          <canvas ref={cv} role="img" aria-label="Scroll-driven film of a PRADA perfume bottle" className="h-full w-full opacity-0 transition-opacity duration-1000"/>
        </div>
        <div className="relative flex-1 md:absolute md:inset-0 md:flex-none pointer-events-none">
          {STAGES.map((s,i)=>(
            <div key={i} ref={e=>{els.current[i]=e;}} style={{opacity:i===0?1:0}}
              className={`absolute inset-0 flex items-start px-6 pt-5 md:items-center md:px-[7vw] md:pt-0 ${s.pos}`}>
              <div className={s.big?"w-full":"max-w-[22rem] md:max-w-sm"}>
                {s.big&&<p className="label mb-4">{s.t}</p>}
                {s.big?<h1 className="font-serif text-4xl font-light italic leading-tight md:text-7xl">{s.s}</h1>
                  :<h2 className="font-serif text-2xl font-light leading-snug md:text-4xl" style={{textShadow:"0 1px 24px #080706"}}>{s.t}</h2>}
                {!s.big&&s.s&&<p className="mt-3 text-sm font-light leading-relaxed text-beige md:mt-4">{s.s}</p>}
                {s.cta&&<a href="#fragrance" className="mt-5 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[.3em] text-gold">Discover the fragrance</a>}
              </div>
            </div>))}
        </div>
      </div>
    </section>);
}
