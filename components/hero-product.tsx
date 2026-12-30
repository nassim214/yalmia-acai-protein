import Image from "next/image";
import styles from "./hero-product.module.css";

const ingredients = [
  { type: "protein", title: "البروتين", text: "يقوي الشعر من الداخل ويعزز بنيته الطبيعية." },
  { type: "drop", title: "الأحماض الأمينية", text: "ترمم ألياف الشعر التالفة وتمنحه مرونة ولمعاناً." },
  { type: "leaf", title: "زيت الأركان", text: "يغذي الشعر بعمق، يرطبه ويحميه من الجفاف." },
  { type: "shield", title: "أكاي", text: "غني بمضادات الأكسدة لحماية الشعر وإعادة حيويته." },
] as const;

function Icon({ type }: { type: (typeof ingredients)[number]["type"] }) {
  if (type === "drop") return <svg viewBox="0 0 48 48"><path d="M24 5S10 21 10 31a14 14 0 0 0 28 0C38 21 24 5 24 5Z"/></svg>;
  if (type === "leaf") return <svg viewBox="0 0 48 48"><path d="M9 37c11-1 20-8 28-25M13 31C5 24 8 14 9 10c9 0 17 4 18 12M25 25c4-11 13-13 18-13 1 10-4 18-14 19"/></svg>;
  if (type === "shield") return <svg viewBox="0 0 48 48"><path d="M24 5 40 11v11c0 11-6 17-16 21C14 39 8 33 8 22V11L24 5Z"/><path d="m17 25 5 5 10-12"/></svg>;
  return <svg viewBox="0 0 48 48"><path d="M14 8h8v8h-8zM26 17h8v8h-8zM9 27h8v8H9zM22 32h8v8h-8z"/><path d="m22 12 8 9M13 31l5-14m0 19 8-15"/></svg>;
}

export function HeroProduct() {
  return (
    <section className={styles.section} aria-labelledby="ingredients-title">
      <div className={styles.layout}>
        <div className={styles.copy} dir="rtl">
          <div className={styles.kicker}><span />الأمازون في شعرك<span /></div>
          <h2 id="ingredients-title">مكونات طبيعية<br/>نتائج احترافية.</h2>
          <p className={styles.subtitle}>علاج غني بالبروتين لشعر أكثر نعومة ولمعان</p>
          <div className={styles.cards}>
            {ingredients.map((item) => (
              <article className={styles.card} key={item.title}>
                <span className={styles.icon}><Icon type={item.type}/></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.visual}>
          <Image
            src="/images/acai-luxury-composition.jpg"
            alt="De La Vu Açaí Amazon Fruits professional hair treatment"
            width={1024}
            height={1536}
            sizes="(max-width: 700px) 100vw, 57vw"
            className={styles.productImage}
          />
        </div>
      </div>
    </section>
  );
}
