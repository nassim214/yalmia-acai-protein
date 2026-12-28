export type ProductSizeId = "120ml" | "1000ml";
export const productOptions = {
  "120ml": { id: "120ml" as const, label: "120ml", title: "الحجم الصغير", price: 180, image: "/images/acai-120ml-lifestyle.jpeg", description: "مناسب للتجربة، السفر والاستعمال الخفيف." },
  "1000ml": { id: "1000ml" as const, label: "1 لتر · 1000ml", title: "الحجم الاحترافي", price: 700, image: "/images/acai-1000ml-product.webp", description: "مناسب للصالونات، الاستعمال المتكرر والروتين الكامل." }
};
