"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, ChevronDown, CircleCheck, CreditCard, Droplets, LockKeyhole, Minus, Plus, ShieldCheck, ShoppingBag, Sparkles, Star, Truck, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productOptions, type ProductSizeId } from "@/components/product-options";

const gallery = [
  { src: "/images/product-bottle-1l.webp", alt: "De La Vu Açaí Professional Hair Protein 1000ml", product: true },
  { src: "/images/product-sachet-120ml.jpg", alt: "De La Vu Açaí Amazon Fruits 120ml sachet" },
  { src: "/images/acai-campaign.jpg", alt: "Luxury açaí hair care campaign" },
  { src: "/images/acai-duo-cool.jpg", alt: "De La Vu Açaí 1000ml bottle and 120ml sachet" }
];

const benefits = [
  [WandSparkles, "إصلاح الشعر المتضرر"], [Sparkles, "القضاء على الهيشان"],
  [Droplets, "ترطيب عميق"], [ShieldCheck, "تركيبة صالونات احترافية"],
  [Star, "لمعان يدوم طويلاً"], [CircleCheck, "مناسب لجميع أنواع الشعر"]
] as const;

const trust = [
  [Check, "الدفع عند الاستلام", "بدون أداء مسبق"], [Truck, "توصيل سريع", "خلال 24–48 ساعة"],
  [LockKeyhole, "طلب آمن", "بياناتك محمية"], [ShieldCheck, "جودة مضمونة", "منتج احترافي"]
] as const;

const details = [
  ["الوصف", "De La Vu Açaí Protein عناية احترافية بحجم 1000ml، مطورة للمساعدة على تنعيم الشعر، تقليل الهيشان واستعادة اللمعان بلمسة نهائية فاخرة."],
  ["المكونات", "خلاصة الأساي الغنية بمضادات الأكسدة، البروتين، الكيراتين ومزيج من الزيوت المرطبة. لائحة المكونات الكاملة متوفرة على العبوة."],
  ["طريقة الاستعمال", "يغسل الشعر ويجفف جزئياً، ثم يوزع المنتج بالتساوي خصلة بخصلة. الاستعمال المهني داخل الصالون موصى به للحصول على أفضل نتيجة."],
  ["التوصيل والاسترجاع", "التوصيل متوفر حسب المدينة خلال 24–48 ساعة. يتم تأكيد الطلب هاتفياً قبل الإرسال، والاسترجاع حسب حالة المنتج وسياسة التوصيل."],
  ["الأسئلة الشائعة", "مناسب لمعظم أنواع الشعر، لكن النتيجة وطريقة التطبيق تختلف حسب حالة الشعر. تواصل معنا قبل الطلب للحصول على توجيه مناسب."]
];

export function ProductShowcase({ selectedSize, onSelectSize }: { selectedSize: ProductSizeId; onSelectSize: (size: ProductSizeId) => void }) {
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const selectedProduct = productOptions[selectedSize];
  const dynamicGallery = [
    { src: selectedProduct.image, alt: `De La Vu Açaí ${selectedProduct.label}`, product: selectedSize === "1000ml" },
    ...gallery.filter((item) => item.src !== selectedProduct.image)
  ];
  const dynamicDetails = [["الوصف", `De La Vu Açaí Protein عناية احترافية بحجم ${selectedProduct.label}. ${selectedProduct.description} تساعد على تنعيم الشعر، تقليل الهيشان واستعادة اللمعان.`], ...details.slice(1)];
  const selectSize = (size: ProductSizeId) => { setActive(0); onSelectSize(size); };

  return (
    <section id="hero" aria-labelledby="product-title" className="relative bg-[#f7fafc] px-4 pb-20 pt-28 md:px-6 md:pb-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(255,255,255,.95),transparent_32%),radial-gradient(circle_at_92%_8%,rgba(93,158,194,.12),transparent_28%)]" />
      <div className="relative mx-auto max-w-[1380px]">
        <div className="mb-7 flex items-center justify-between border-b border-[#18384c]/10 pb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-[#527084]">
          <span>Professional Hair Ritual</span>
          <span className="hidden items-center gap-2 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600" /> متوفر الآن</span>
        </div>


        <div className="grid items-start gap-10 lg:grid-cols-[1.18fr_.82fr] xl:gap-16">
          <div className="min-w-0 lg:order-2 lg:sticky lg:top-28">
            <div className="flex flex-col gap-4">
              <div className="order-2 flex gap-3 overflow-x-auto pb-1 md:justify-center">
                {dynamicGallery.map((item, index) => (
                  <button key={item.src} type="button" onClick={() => setActive(index)} aria-label={'عرض الصورة ' + (index + 1)} aria-pressed={active === index}
                    className={'relative h-[78px] w-[72px] shrink-0 overflow-hidden rounded-2xl border bg-white transition duration-300 md:h-[96px] md:w-[96px] ' + (active === index ? "border-[#6ea2bf] shadow-[0_10px_30px_rgba(74,49,30,.14)]" : "border-black/10 opacity-70 hover:opacity-100")}>
                    <Image src={item.src} alt="" fill sizes="92px" className={item.product ? "object-contain p-2" : "object-cover"} />
                  </button>
                ))}
              </div>

              <div className="group relative order-1 min-h-[520px] w-full overflow-hidden rounded-[20px] border border-white/70 bg-white shadow-[0_34px_100px_rgba(63,43,28,.13)] md:min-h-[720px]">
                <div className="absolute left-5 top-5 z-10 rounded-full border border-white/60 bg-white/75 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#3d6075] shadow-sm backdrop-blur-xl">De La Vu · {selectedProduct.label}</div>
                {dynamicGallery.map((item, index) => (
                  <div key={item.src} className={'absolute inset-0 transition-all duration-700 ease-out ' + (active === index ? "scale-100 opacity-100" : "pointer-events-none scale-[1.02] opacity-0")}>
                    <Image src={item.src} alt={item.alt} fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 55vw"
                      className={'transition-transform duration-700 ease-out group-hover:scale-[1.045] ' + (item.product ? "object-contain p-12 md:p-20" : "object-cover")} />
                  </div>
                ))}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/10 to-transparent" />
                <div className="absolute bottom-5 right-5 rounded-full bg-white/80 px-3 py-2 text-[10px] font-semibold text-black/60 backdrop-blur-lg">حرّك الصورة للتكبير</div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/80 lg:order-1 bg-white/90 p-5 shadow-[0_28px_90px_rgba(63,43,28,.1)] backdrop-blur-xl sm:p-8 xl:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#76a8c3]/25 bg-[#edf6fb] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#356c8c]"><Sparkles className="h-3.5 w-3.5" /> Best Seller</div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div><p className="text-xs font-semibold uppercase tracking-[.22em] text-black/40">De La Vu · Amazon Fruits</p>
                <h1 id="product-title" className="mt-3 font-display text-3xl font-semibold leading-[1.2] text-[#142b3a] sm:text-4xl xl:text-[2.75rem]">Açaí Professional<br />Hair Protein</h1></div>
              <span className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-black/50">{selectedProduct.label}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-black/10 pb-6 text-sm"><span className="flex items-center gap-2 font-semibold text-emerald-700"><Check className="h-4 w-4" /> الدفع عند الاستلام</span><span className="flex items-center gap-2 text-black/50"><Truck className="h-4 w-4 text-[#5d91ae]" /> التوصيل خلال 24–48 ساعة حسب المدينة</span></div>

            <div className="mt-6 flex flex-wrap items-center gap-3"><span className="font-display text-3xl font-semibold">{selectedProduct.price} DH</span><span className="rounded-full bg-[#edf6fb] px-3 py-1 text-xs font-bold text-[#376f92]">{selectedProduct.title}</span></div><div className="mt-5"><p className="mb-3 text-sm font-bold">اختاري الحجم</p><div className="grid grid-cols-2 gap-3">{(["120ml", "1000ml"] as ProductSizeId[]).map((size) => { const option = productOptions[size]; return <button key={size} type="button" onClick={() => selectSize(size)} aria-pressed={selectedSize === size} className={'rounded-2xl border p-4 text-right transition ' + (selectedSize === size ? "border-[#376f92] bg-[#edf6fb] ring-2 ring-[#8eb8cf]/20" : "border-black/10 bg-white")}><span className="block text-sm font-bold">{option.label}</span><span className="mt-1 block text-xs text-black/50">{option.price} DH</span></button>; })}</div></div>
            <p className="mt-5 text-[15px] leading-8 text-black/60">طقس عناية احترافي مستوحى من قوة الأساي، يمنح الشعر المتعب نعومة حريرية، ترطيباً عميقاً ولمعاناً يليق بنتيجة الصالون.</p>

            <div className="mt-7 grid grid-cols-2 gap-2.5">
              {benefits.map(([Icon, label]) => (
                <div key={label} className="flex min-h-[66px] items-center gap-3 rounded-2xl border border-[#426d84]/10 bg-[#f4f9fc] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#76a8c3]/30 hover:bg-white hover:shadow-[0_10px_30px_rgba(71,47,29,.08)]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#477f9f] shadow-sm"><Icon className="h-4 w-4" /></span>
                  <span className="text-xs font-semibold leading-5 text-[#3a2d27] sm:text-[13px]">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-black/10 py-6">
              {trust.map(([Icon, title, detail]) => <div key={title} className="flex gap-3"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#4d83a1]" /><div><p className="text-xs font-bold">{title}</p><p className="mt-1 text-[11px] text-black/40">{detail}</p></div></div>)}
            </div>

            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between"><label className="text-sm font-bold">الكمية</label><span className="text-xs text-emerald-700">جاهز للتوصيل</span></div>
              <div className="grid grid-cols-[116px_1fr] gap-3">
                <div className="flex min-h-14 items-center justify-between rounded-2xl border border-black/10 bg-[#f7fafc] p-1">
                  <button type="button" aria-label="نقص الكمية" onClick={() => setQuantity(q => Math.max(1, q - 1))} className="flex h-11 w-10 items-center justify-center rounded-xl hover:bg-white"><Minus className="h-4 w-4" /></button>
                  <span className="text-sm font-bold">{quantity}</span>
                  <button type="button" aria-label="زد الكمية" onClick={() => setQuantity(q => Math.min(9, q + 1))} className="flex h-11 w-10 items-center justify-center rounded-xl hover:bg-white"><Plus className="h-4 w-4" /></button>
                </div>
                <Button asChild className="min-h-14 rounded-2xl bg-[#143247] text-base shadow-[0_14px_35px_rgba(20,65,91,.22)] hover:bg-[#2d6d91]"><a href="#order">اطلب الآن · {quantity * selectedProduct.price} DH</a></Button>
              </div>
              <button type="button" onClick={() => setAdded(true)} className="mt-3 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border border-[#315f78]/20 bg-white text-sm font-bold transition hover:-translate-y-0.5 hover:border-[#4d83a1]/50 hover:shadow-lg"><ShoppingBag className="h-4 w-4" /> {added ? "تمت الإضافة للسلة" : "أضف إلى السلة"}</button>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#f7fafc] px-3 py-2 text-xs font-semibold text-black/55"><CreditCard className="h-4 w-4 text-[#4d83a1]" /> الأداء نقداً عند الاستلام</div>

            <div className="mt-8 divide-y divide-black/10 border-t border-black/10">
              {dynamicDetails.map(([title, content], index) => <details key={title} className="group" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-bold marker:hidden">{title}<ChevronDown className="h-4 w-4 text-black/45 transition group-open:rotate-180" /></summary><p className="pb-5 text-sm leading-7 text-black/55">{content}</p></details>)}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-3 bottom-3 z-50 flex gap-2 rounded-[20px] border border-white/70 bg-white/95 p-2 shadow-[0_18px_60px_rgba(0,0,0,.2)] backdrop-blur-xl lg:hidden">
        <button type="button" onClick={() => setAdded(true)} className="flex min-h-12 w-14 items-center justify-center rounded-2xl border border-black/10" aria-label="أضف إلى السلة"><ShoppingBag className="h-5 w-5" /></button>
        <Button asChild className="min-h-12 flex-1 rounded-2xl bg-[#142b3a]"><a href="#order">اطلب الآن · {quantity * selectedProduct.price} DH</a></Button>
      </div>
    </section>
  );
}
