import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FESTIVE_PRESETS, isFestiveKey } from "@/features/invitations/templates/festive/presets";
import { TemplateDemo } from "../demo";

/** Trang xem thử mẫu lễ hội với dữ liệu mẫu: để chủ tiệc xem trước khi tạo, và để quay video giới thiệu. */

export function generateStaticParams() {
  return Object.keys(FESTIVE_PRESETS).map((key) => ({ key }));
}

export async function generateMetadata({ params }: PageProps<"/mau/[key]">): Promise<Metadata> {
  const { key } = await params;
  if (!isFestiveKey(key)) return { title: "Không tìm thấy mẫu" };
  return { title: `Mẫu thiệp ${FESTIVE_PRESETS[key].name}`, description: FESTIVE_PRESETS[key].description };
}

export default async function Page({ params }: PageProps<"/mau/[key]">) {
  const { key } = await params;
  if (!isFestiveKey(key)) notFound();
  return <TemplateDemo presetKey={key} mode="party" />;
}
