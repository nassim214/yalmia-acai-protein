import Image from "next/image";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import { productOptions, type ProductSizeId } from "@/components/product-options";

const sizes = [
  { size: "1 لتر", ml: "1000ml", title: "الحجم الاحترافي", description: "مناسب للصالونات، الاستعمال المتكرر والروتين الكامل.", image: "/images/acai-1l-poster.png", imageClass: "h-full", badge: "الأكثر طلباً", features: ["كمية احترافية", "قيمة أفضل للاستعمال المتكرر"] },
  { size: "120ml", ml: "120ml", title: "الحجم الصغير", description: "اختيار عملي للتجربة، السفر أو الاستعمال الخفيف.", image: "/images/acai-120ml-poster.png", imageClass: "h-full", badge: "للتجربة", features: ["خفيف وسهل الحمل", "نفس التركيبة الاحترافية"] }
];

export function SizeShowcase({ selectedSize, onSelectSize }: { selectedSize: ProductSizeId; onSelectSize: (size: ProductSizeId) => void }) {
  return (
    <section aria-labelledby="sizes-title" className="bg-white px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 border-b border-[#17384b]/10 pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#edf6fb] px-3 py-1.5 text-xs font-bold text-[#376f92]"><Sparkles className="h-4 w-4" /> اختاري الحجم المناسب</div>
            <h2 id="sizes-title" className="mt-4 font-display text-3xl font-semibold text-[#142b3a] md:text-5xl">جوج أحجام، نفس الجودة.</h2>
          </div>
          <p className="max-w-md leading-8 text-black/50">اختاري بين الحجم الاحترافي 1 لتر أو الحجم الصغير 120ml حسب الاستعمال ديالك.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {sizes.map((item) => (
            <article key={item.ml} className={'group overflow-hidden rounded-[24px] border bg-[#f4f8fb] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(34,78,104,.14)] ' + (selectedSize === item.ml ? "border-[#376f92] ring-2 ring-[#8eb8cf]/25" : "border-[#17384b]/10")}>
              <div className="relative aspect-[3/4] overflow-hidden bg-[#160921]">
                <span className="absolute right-5 top-5 z-10 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#376f92] shadow-sm">{item.badge}</span>
                <div className="absolute inset-0 flex items-end justify-center pb-5">
                  <div className={"relative w-full transition-transform duration-700 group-hover:scale-[1.025] " + item.imageClass}>
                    <Image src={item.image} alt={"De La Vu Açaí " + item.ml} fill sizes="(max-width: 768px) 80vw, 35vw" className="object-cover" />
                  </div>
                </div>
                <div className="absolute bottom-5 left-5 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 backdrop-blur-lg">
                  <p className="font-display text-2xl font-bold text-[#142b3a]">{item.size}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[.15em] text-black/40">{item.ml}</p>
                </div>
              </div>

              <div className="bg-white p-5 md:p-7">
                <h3 className="font-display text-2xl font-semibold text-[#142b3a]">{item.title}</h3>
                <div className="mt-3 flex items-center justify-between gap-3"><strong className="font-display text-3xl text-[#142b3a]">{productOptions[item.ml as ProductSizeId].price} DH</strong>{selectedSize === item.ml ? <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">مختار</span> : null}</div>
                <p className="mt-3 leading-7 text-black/52">{item.description}</p>
                <div className="mt-5 space-y-2">
                  {item.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-black/65">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#edf6fb] text-[#376f92]"><Check className="h-3.5 w-3.5" /></span>
                      {feature}
                    </div>
                  ))}
                </div>
                <a href="#order" onClick={() => onSelectSize(item.ml as ProductSizeId)} className="mt-6 flex min-h-13 items-center justify-center gap-2 rounded-2xl border border-[#17384b]/15 bg-[#142b3a] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#2d6d91]">
                  <ShoppingBag className="h-4 w-4" /> اختار {item.size}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
