"use client";

import Image from "next/image";
import { useActionState, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Droplets, Facebook, Instagram, Leaf, PackageCheck, ShieldCheck, Sparkles, Truck, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { submitLead } from "@/app/actions";
import { ProductShowcase } from "@/components/product-showcase";
import { ReelsShowcase } from "@/components/reels-showcase";
import { SizeShowcase } from "@/components/size-showcase";
import { productOptions, type ProductSizeId } from "@/components/product-options";
import { HeroProduct } from "@/components/hero-product";

const benefits = [
  "تنعيم الشعر وتقليل مظهر الهيشان",
  "لمعان طبيعي وملمس حريري",
  "تركيبة احترافية مناسبة للعناية المتقدمة",
  "حجم 1000ml عملي للصالونات والاستعمال المتكرر"
];

const steps = [
  ["1", "خلي معلوماتك", "دخل الاسم، الهاتف والمدينة في الفورم."],
  ["2", "تأكيد الطلب", "غادي نتواصلو معك باش نأكدو المنتج وطريقة الاستعمال."],
  ["3", "التوصيل", "التوصيل متوفر حسب المدينة داخل المغرب."]
];

const faqs = [
  ["واش المنتج كينعم الشعر؟", "نعم، المنتج موجه لتنعيم الشعر وتحسين الملمس وتقليل مظهر الهيشان عند استعماله بالطريقة الصحيحة."],
  ["شنو الحجم ديالو؟", "متوفر بحجم 120ml للتجربة و1L للصالونات أو الاستعمال المتكرر."],
  ["واش مناسب لجميع أنواع الشعر؟", "كيختلف حسب حالة الشعر. لهذا كنفضلو نتواصلو معك قبل الطلب باش نعطيوك نصيحة مناسبة."],
  ["كيفاش نطلب؟", "عمر الفورم فآخر الصفحة، وغادي نتواصلو معك لتأكيد الطلب والتوصيل." ]
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function LandingExperience() {
  const [selectedSize, setSelectedSize] = useState<ProductSizeId>("1000ml");
  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Product",
      name: "De La Vu Açaí Amazon Fruits Protein 1000ml",
      description: "بروتين احترافي للشعر بخلاصة الأساي، البروتين والكيراتين لتنعيم الشعر وتقليل الهيشان.",
      brand: { "@type": "Brand", name: "De La Vu" },
      category: "Hair Care"
    }),
    []
  );

  return (
    <main className="relative overflow-hidden bg-white text-[#151515]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#hero" className="font-display text-lg font-semibold tracking-normal">Moncef Brasil Pro</a>
          <div className="hidden items-center gap-7 text-sm text-black/55 md:flex">
            <a href="#benefits">الفوائد</a>
            <a href="#formula">التركيبة</a>
            <a href="#order">الطلب</a>
          </div>
          <Button asChild className="px-5 py-2.5"><a href="#order">اطلب الآن</a></Button>
        </nav>
      </header>

      <ProductShowcase selectedSize={selectedSize} onSelectSize={setSelectedSize} />

      <section id="story" className="relative px-5 pb-18 pt-20 md:pb-24 md:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(211,184,119,.22),transparent_34%),linear-gradient(180deg,#ffffff_0%,#f8fbfd_72%,#ffffff_100%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal className="text-center lg:text-right">
            <p className="mb-5 inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#376f92] shadow-[0_10px_35px_rgba(0,0,0,.05)]">
              بروتين احترافي للشعر {productOptions[selectedSize].label}
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
              شعر أنعم، أهدأ، وأكثر لمعاناً من أول استعمال
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-black/62 lg:mx-0">
              De La Vu Açaí Amazon Fruits تركيبة مهنية بخلاصة الأساي، البروتين والكيراتين لتنعيم الشعر وتقليل مظهر الهيشان مع لمسة نهائية ناعمة وطبيعية.
            </p>
            <div className="mt-8 grid gap-3 text-right sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-black/70">
                  <Check className="h-4 w-4 shrink-0 text-[#376f92]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button asChild><a href="#order">أريد الطلب</a></Button>
              <Button asChild variant="secondary"><a href="#formula">شاهد التركيبة</a></Button>
            </div>
          </Reveal>

          <Reveal className="flex justify-center">
            <div className="relative w-full max-w-[430px] overflow-hidden rounded-[2rem] bg-[#f7fafc] shadow-[0_24px_70px_rgba(65,49,91,.10)]">
              <Image
                src="/images/acai-duo-cool-v2.png"
                width={1024}
                height={1536}
                alt="De La Vu Açaí Amazon Fruits 1000ml and 120ml"
                className="h-[520px] w-full object-cover object-[center_42%] sm:h-[600px]"
                sizes="(max-width: 640px) 92vw, 430px"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="benefits" className="bg-white px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-2xl">
            <span className="text-sm font-semibold text-[#376f92]">قيمة المنتج</span>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">ماشي غير منتج، روتين عناية للشعر.</h2>
            <p className="mt-5 leading-8 text-black/60">ركزنا على العناصر اللي كتهم العميل: النعومة، تقليل الهيشان، الترطيب، وسهولة الطلب.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Feature icon={<Sparkles className="h-6 w-6" />} title="نعومة ولمعان" text="يحسن ملمس الشعر ويعطيه مظهراً أكثر هدوءاً ولمعاناً." />
            <Feature icon={<ShieldCheck className="h-6 w-6" />} title="تقليل الهيشان" text="يساعد على ترتيب الشعر المتعب والجاف ويخليه أسهل في التصفيف." />
            <Feature icon={<PackageCheck className="h-6 w-6" />} title="حجم احترافي" text="متوفر بحجم 120ml للتجربة و1L للاستعمال الاحترافي والمتكرر." />
          </div>
        </div>
      </section>

      <HeroProduct />

      <section className="bg-white px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-2xl">
            <span className="text-sm font-semibold text-[#376f92]">طريقة الطلب</span>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">الطلب واضح وبسيط.</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <article key={number} className="rounded-[1.25rem] border border-black/10 bg-[#f8fbfd] p-7">
                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#151515] font-semibold text-white">{number}</div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-8 text-black/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SizeShowcase selectedSize={selectedSize} onSelectSize={setSelectedSize} />

      <ReelsShowcase />

      <section id="faq" className="bg-[#f4f8fb] px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <span className="text-sm font-semibold text-[#376f92]">الأسئلة الشائعة</span>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">قبل الطلب</h2>
          </div>
          <div>
            <Accordion type="single" collapsible className="divide-y divide-black/10 rounded-[1.25rem] border border-black/10 bg-white px-5">
              {faqs.map(([question, answer], index) => (
                <AccordionItem value={"item-" + index} key={question}>
                  <AccordionTrigger className="text-[#142b3a] hover:text-[#356c8c] group-open:text-[#356c8c]">{question}</AccordionTrigger>
                  <AccordionContent className="text-black/65">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section id="order" className="bg-white px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[1.75rem] border border-black/10 bg-[#f8fbfd] p-6 shadow-[0_22px_70px_rgba(0,0,0,.07)] md:p-10 lg:grid-cols-[1fr_.95fr]">
          <Reveal>
            <span className="text-sm font-semibold text-[#376f92]">طلب المنتج</span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">بغيتي تطلب De La Vu Açaí Protein؟</h2>
            <p className="mt-5 max-w-xl leading-8 text-black/62">خلي معلوماتك وغادي نتواصلو معك لتأكيد الطلب، المدينة، وطريقة الاستعمال المناسبة.</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-black/62">
              <span className="rounded-full border border-black/10 bg-white px-4 py-2">توصيل حسب المدينة</span>
              <span className="rounded-full border border-black/10 bg-white px-4 py-2">استشارة قبل الطلب</span>
              <span className="rounded-full border border-black/10 bg-white px-4 py-2">الحجم المختار: {productOptions[selectedSize].label}</span><span className="rounded-full border border-black/10 bg-white px-4 py-2">الثمن: {productOptions[selectedSize].price} DH</span>
            </div>
          </Reveal>
          <LeadForm selectedSize={selectedSize} onSelectSize={setSelectedSize} />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#102a3a] px-5 pb-28 pt-14 text-white lg:pb-14">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          <div><p className="font-display text-2xl font-semibold">Moncef Brasil Pro</p><p className="mt-4 max-w-sm text-sm leading-7 text-white/60">منتجات احترافية للعناية بالشعر، مع تأكيد الطلب هاتفياً والدفع عند الاستلام.</p></div>
          <div><p className="font-bold">معلومات الطلب</p><ul className="mt-4 space-y-3 text-sm text-white/65"><li>التوصيل خلال 24–48 ساعة حسب المدينة</li><li>مصاريف التوصيل كتتأكد مع الطلب</li><li>الدفع نقداً عند الاستلام</li></ul></div>
          <div><p className="font-bold">تابعنا</p><div className="mt-4 flex gap-3"><a href="https://www.instagram.com/moncef_brasil_pro/" target="_blank" rel="noreferrer" aria-label="Moncef Brasil Pro على Instagram" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10"><Instagram className="h-5 w-5" /></a><a href="https://www.facebook.com/moncef_brasil_pro" target="_blank" rel="noreferrer" aria-label="Moncef Brasil Pro على Facebook" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10"><Facebook className="h-5 w-5" /></a></div></div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-xs text-white/40">© 2026 Moncef Brasil Pro. جميع الحقوق محفوظة.</div>
      </footer>
      <a href="https://wa.me/212645520062?text=Salam%2C%20bghit%20n3ref%20kter%203la%20De%20La%20Vu%20Acai." target="_blank" rel="noreferrer" aria-label="تواصل معنا عبر WhatsApp" className="group fixed bottom-24 left-4 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_38px_rgba(37,211,102,.42)] transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 lg:bottom-6 lg:left-6">
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/25 [animation-duration:2.2s]" />
        <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 fill-current"><path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.62-1.52-1.89-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26s.97 2.62 1.1 2.8c.14.18 1.91 2.92 4.63 4.1.65.28 1.15.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32zM16.05 3.2A12.61 12.61 0 0 0 5.22 22.27L3.2 28.8l6.71-1.97A12.61 12.61 0 1 0 16.05 3.2zm0 22.95c-2.08 0-4.12-.56-5.9-1.61l-.42-.25-3.98 1.17 1.2-3.88-.28-.44a10.34 10.34 0 1 1 9.38 5.01z" /></svg>
        <span className="pointer-events-none absolute left-[calc(100%+10px)] hidden whitespace-nowrap rounded-xl bg-[#102a3a] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">تواصل معنا</span>
      </a>
    </main>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="rounded-[1.25rem] border border-black/10 bg-[#f8fbfd] p-7">
      <div className="mb-7 text-[#376f92]">{icon}</div>
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      <p className="mt-4 leading-8 text-black/60">{text}</p>
    </article>
  );
}

function LeadForm({ selectedSize, onSelectSize }: { selectedSize: ProductSizeId; onSelectSize: (size: ProductSizeId) => void }) {
  const [state, formAction, pending] = useActionState(submitLead, {
    ok: false,
    message: ""
  });
  return (
    <div className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_18px_60px_rgba(0,0,0,.06)] md:p-7">
      <form action={formAction} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input name="name" required minLength={2} autoComplete="name" aria-label="الاسم الكامل" placeholder="الاسم الكامل" className="min-h-[52px] rounded-2xl border border-black/10 bg-[#f8fbfd] px-4 text-right outline-none ring-[#8eb8cf]/35 placeholder:text-black/35 focus:ring-2" />
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={6} aria-label="رقم الهاتف" placeholder="رقم الهاتف" className="min-h-[52px] rounded-2xl border border-black/10 bg-[#f8fbfd] px-4 text-right outline-none ring-[#8eb8cf]/35 placeholder:text-black/35 focus:ring-2" />
        </div>
        <input name="city" required minLength={2} autoComplete="address-level2" aria-label="المدينة" placeholder="المدينة" className="min-h-[52px] w-full rounded-2xl border border-black/10 bg-[#f8fbfd] px-4 text-right outline-none ring-[#8eb8cf]/35 placeholder:text-black/35 focus:ring-2" />
        <input name="address" required minLength={5} autoComplete="street-address" aria-label="العنوان الكامل" placeholder="العنوان الكامل: الحي، الزنقة، رقم الدار..." className="min-h-[52px] w-full rounded-2xl border border-black/10 bg-[#f8fbfd] px-4 text-right outline-none ring-[#8eb8cf]/35 placeholder:text-black/35 focus:ring-2" />
        <select name="service" aria-label="الحجم المختار" value={selectedSize} onChange={(event) => onSelectSize(event.target.value as ProductSizeId)} className="min-h-[52px] w-full rounded-2xl border border-black/10 bg-[#f8fbfd] px-4 text-right outline-none ring-[#8eb8cf]/35 focus:ring-2">
          <option value="120ml">De La Vu Açaí 120ml — 180 DH</option>
          <option value="1000ml">De La Vu Açaí 1L — 700 DH</option>
        </select>        <Button type="submit" disabled={pending} className="min-h-14 w-full disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? "جاري إرسال الطلب..." : `أكد الطلب · ${productOptions[selectedSize].price} DH`}
        </Button>
        {state.message ? (
          <div role="status" aria-live="polite" className={`rounded-xl px-4 py-3 text-center text-sm ${state.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}><p className="font-bold">{state.message}</p>{state.ok ? <p className="mt-1">{productOptions[selectedSize].label} · {productOptions[selectedSize].price} DH · الأداء عند الاستلام</p> : null}</div>
        ) : null}
        <div className="flex items-center justify-center gap-2 text-center text-xs leading-6 text-black/45">
          <Truck className="h-4 w-4" />
          <span>غادي نتواصلو معك فقط لتأكيد الطلب والتوصيل.</span>
        </div>
      </form>
    </div>
  );
}
