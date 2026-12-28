"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Instagram, Volume2 } from "lucide-react";

const reels = [
  {
    video: "/videos/reel-1.mp4",
    href: "https://www.instagram.com/p/DZDauXYsT8Y/",
    eyebrow: "طريقة الاستعمال",
    title: "Manaus Tropical",
    stat: "شاهد النتيجة كاملة"
  },
  {
    video: "/videos/reel-2.mp4",
    href: "https://www.instagram.com/p/DZU34qGMFOc/",
    eyebrow: "نتيجة الصالون",
    title: "نعومة ولمعان احترافي",
    stat: "النتيجة على الشعر"
  },
  {
    video: "/videos/reel-3.mp4",
    href: "https://www.instagram.com/p/DZfocUKM8-R/",
    eyebrow: "البروتين خدام",
    title: "نتيجة حقيقية بلا فلتر",
    stat: "شاهد قبل وبعد"
  }
];

export function ReelsShowcase() {
  const strip = useRef<HTMLDivElement>(null);
  const move = (direction: number) => strip.current?.scrollBy({ left: direction * 340, behavior: "smooth" });

  return (
    <section aria-labelledby="reels-title" className="overflow-hidden bg-white px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-[#18384c]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#edf6fb] px-3 py-1.5 text-xs font-bold text-[#356c8c]">
              <Instagram className="h-4 w-4" /> Reels
            </div>
            <h2 id="reels-title" className="font-display text-3xl font-semibold text-[#142b3a] md:text-5xl">النتيجة كما كتبان فالواقع.</h2>
            <p className="mt-4 max-w-2xl leading-8 text-black/50">فيديوهات حقيقية كتبيّن طريقة الاستعمال، النعومة واللمعان النهائي.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="الفيديو السابق" onClick={() => move(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#18384c]/10 bg-white text-[#315f7b] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f2f8fc]"><ArrowRight className="h-5 w-5" /></button>
            <button type="button" aria-label="الفيديو التالي" onClick={() => move(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#18384c]/10 bg-white text-[#315f7b] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f2f8fc]"><ArrowLeft className="h-5 w-5" /></button>
          </div>
        </div>

        <div ref={strip} className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {reels.map((reel, index) => (
            <article key={reel.video} className="w-[82vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none">
              <a href={reel.href} target="_blank" rel="noreferrer" aria-label={reel.title + " على Instagram"} className="group relative block aspect-[9/13] overflow-hidden rounded-[24px] border border-[#18384c]/10 bg-[#10151b] shadow-[0_22px_60px_rgba(30,73,97,.13)]">
                <video
                  className="h-full w-full object-cover"
                  src={reel.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  aria-label={reel.title}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2332]/80 via-transparent to-black/5" />
                <span className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/85 text-[#326b8b] backdrop-blur-lg"><Instagram className="h-4 w-4" /></span>
                <span className="pointer-events-none absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md"><Volume2 className="h-3.5 w-3.5" /> تلقائي بلا صوت</span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/65">0{index + 1} · {reel.eyebrow}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-8">{reel.title}</h3>
                  <p className="mt-3 text-xs text-white/70">{reel.stat}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
