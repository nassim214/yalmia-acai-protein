export type ProductSizeId = "120ml" | "1000ml";
export const productOptions = {
  "120ml": { id: "120ml" as const, label: "120ml", title: "الحجم الصغير", price: 180, image: "/images/product-sachet-120ml.jpg", description: "مناسب للتجربة، السفر والاستعمال الخفيف." },
  "1000ml": { id: "1000ml" as const, label: "1 لتر · 1000ml", title: "الحجم الاحترافي", price: 700, image: "/images/product-bottle-1l.webp", description: "مناسب للصالونات، الاستعمال المتكرر والروتين الكامل." }
};