"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./ingredients-showcase.module.css";

const ingredients = [
  { icon: "protein", title: "البروتين", text: "يقوي الشعر من الداخل ويعزز بنيته الطبيعية." },
  { icon: "drop", title: "الأحماض الأمينية", text: "ترمم ألياف الشعر التالفة وتمنحه مرونة ولمعاناً." },
  { icon: "leaf", title: "زيت الأركان", text: "يغذي الشعر بعمق، يرطبه ويحميه من الجفاف." },
  { icon: "shield", title: "أكاي", text: "غني بمضادات الأكسدة لحماية الشعر وإعادة حيويته." },
] as const;

function IngredientIcon({ type }: { type: (typeof ingredients)[number]["icon"] }) {
  if (type === "drop") return <svg viewBox="0 0 48 48"><path d="M24 5S10 21 10 31a14 14 0 0 0 28 0C38 21 24 5 24 5Z" /></svg>;
  if (type === "leaf") return <svg viewBox="0 0 48 48"><path d="M9 37c11-1 20-8 28-25M13 31C5 24 8 14 9 10c9 0 17 4 18 12M25 25c4-11 13-13 18-13 1 10-4 18-14 19" /></svg>;
  if (type === "shield") return <svg viewBox="0 0 48 48"><path d="M24 5 40 11v11c0 11-6 17-16 21C14 39 8 33 8 22V11L24 5Z" /><path d="m17 25 5 5 10-12" /></svg>;
  return <svg viewBox="0 0 48 48"><path d="M14 8h8v8h-8zM26 17h8v8h-8zM9 27h8v8H9zM22 32h8v8h-8z" /><path d="m22 12 8 9M13 31l5-14m0 19 8-15" /></svg>;
}

export function IngredientsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), { threshold: 0.14 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="formula" aria-labelledby="formula-title" className={`${styles.section} ${visible ? styles.visible : ""}`}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.layout}>
        <div className={styles.copy} dir="rtl">
          <p className={styles.eyebrow}>التركيبة</p>
          <h2 id="formula-title" className={styles.heading}>مكونات واضحة واحترافية.</h2>
          <div className={styles.cards}>
            {ingredients.map((item) => <article className={styles.card} key={item.title}><span className={styles.icon}><IngredientIcon type={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
        <div className={styles.visual} aria-label="De La Vu Açaí 120ml">
          <div className={styles.circle} />
          <div className={`${styles.leaf} ${styles.leafOne}`} /><div className={`${styles.leaf} ${styles.leafTwo}`} /><div className={`${styles.leaf} ${styles.leafThree}`} />
          <span className={`${styles.bubble} ${styles.bubbleOne}`} /><span className={`${styles.bubble} ${styles.bubbleTwo}`} /><span className={`${styles.bubble} ${styles.bubbleThree}`} />
          <span className={`${styles.berry} ${styles.berryOne}`} /><span className={`${styles.berry} ${styles.berryTwo}`} /><span className={`${styles.berry} ${styles.berryThree}`} />
          <span className={`${styles.particle} ${styles.particleOne}`} /><span className={`${styles.particle} ${styles.particleTwo}`} />
          <div className={styles.podiumShadow} /><div className={styles.podium}><span /></div>
          <div className={styles.product}><Image src="/images/acai-120ml-transparent.png" alt="De La Vu Açaí Amazon Fruits 120ml" width={1536} height={1024} sizes="(max-width: 700px) 52vw, 52vw" loading="lazy" /></div>
        </div>
      </div>
    </section>
  );
}
