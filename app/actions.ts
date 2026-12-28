"use server";

import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(32),
  city: z.string().trim().min(2).max(80),
  address: z.string().trim().min(5).max(240),
  service: z.enum(["120ml", "1000ml"])
});

export type LeadState = { ok: boolean; message: string };

export async function submitLead(_previousState: LeadState, formData: FormData): Promise<LeadState> {
  const parsed = leadSchema.safeParse({
    name: formData.get("name")?.toString(),
    phone: formData.get("phone")?.toString(),
    city: formData.get("city")?.toString(),
    address: formData.get("address")?.toString(),
    service: formData.get("service")?.toString()
  });

  if (!parsed.success) return { ok: false, message: "يرجى إدخال الاسم، المدينة، العنوان ورقم هاتف صحيح." };

  if (!process.env.DATABASE_URL) {
    console.log("New order", parsed.data);
    return { ok: true, message: "تم تسجيل طلبك وسنتواصل معك لتأكيده." };
  }

  try {
    const { PrismaClient } = await Function("return import('@prisma/client')")();
    const prisma = new PrismaClient();
    await prisma.lead.create({ data: { ...parsed.data, source: "moncef-brasil-pro-landing" } });
    await prisma.$disconnect();
    return { ok: true, message: "تم استلام طلبك وسنتواصل معك لتأكيده." };
  } catch {
    console.log("New order", parsed.data);
    return { ok: true, message: "تم استلام طلبك وسنتواصل معك لتأكيده." };
  }
}