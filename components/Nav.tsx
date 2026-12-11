"use client";
import {useEffect,useState} from "react";
const links=[["The Fragrance","#fragrance"],["The Story","#story"],["The Collection","#collection"],["Discover","#discover"]];
export default function Nav(){
  const [s,setS]=useState(false);
  useEffect(()=>{const f=()=>setS(scrollY>40);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
  return <nav className={`fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between px-6 transition-colors duration-700 md:px-10 ${s?"border-b border-gold/20 bg-ink/90":"border-b border-transparent"}`}>
    <a href="#" className="font-serif text-xl tracking-[.4em] text-ivory">PRADA</a>
    <ul className="hidden gap-9 md:flex">{links.map(([l,h])=><li key={l}><a href={h} className="label transition-colors duration-500 hover:text-ivory">{l}</a></li>)}</ul>
    <a href="#discover" className="label md:hidden">Discover</a>
  </nav>;
}
