import Image from "next/image";
import sizesOf from "@/data/image-sizes.json";

export type PhotoName = keyof typeof sizesOf;

/** Tỉ lệ rộng / cao thật của ảnh. */
export const ratioOf = (name: PhotoName) => sizesOf[name][0] / sizesOf[name][1];

/** Ảnh phủ kín khung cha (khung cha phải có position). */
export function Photo({ name, alt, sizes, focus = "50% 50%", className = "", priority = false }: {
  name: PhotoName;
  alt: string;
  sizes: string;
  focus?: string;
  className?: string;
  priority?: boolean;
}) {
  return <Image src={name} alt={alt} fill sizes={sizes} preload={priority} fetchPriority={priority ? "high" : undefined} className={`object-cover ${className}`} style={{ objectPosition: focus }} />;
}
