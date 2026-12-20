import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FESTIVE_PRESETS, isFestiveKey } from "@/features/invitations/templates/festive/presets";
import { TemplateDemo } from "../../demo";

/** Xem thử mẫu ở chế độ báo tin, chúc mừng (không có tiệc). */

export function generateStaticParams() {
  return Object.keys(FESTIVE_PRESETS).map((key) => ({ key }));
}

export async function generateMetadata({ params }: PageProps<"/mau/[key]/bao-tin">): Promise<Metadata> {
  const { key } = await params;
  if (!isFestiveKey(key)) return { title: "Không tìm thấy mẫu" };
  return { title: `Mẫu thiệp ${FESTIVE_PRESETS[key].name} · báo tin`, description: FESTIVE_PRESETS[key].description };
}

export default async function Page({ params }: PageProps<"/mau/[key]/bao-tin">) {
  const { key } = await params;
  if (!isFestiveKey(key)) notFound();
  return <TemplateDemo presetKey={key} mode="notice" />;
}
