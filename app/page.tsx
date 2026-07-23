import type { Metadata } from "next";
import { fetchProduct } from "@/lib/api";
import HomeHero from "@/components/HomeHero";

export const metadata: Metadata = {
  title: "Home",
  description: "Everyday objects, thoughtfully chosen.",
};

export default async function HomePage() {
  const featuredProduct = await fetchProduct(1);

  return (
    <HomeHero
      imageSrc={
        featuredProduct
          ? (featuredProduct.images[0] ?? featuredProduct.thumbnail)
          : undefined
      }
      imageAlt={featuredProduct?.title}
    />
  );
}
