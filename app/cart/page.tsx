import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review items in your shopping cart.",
};

export default function CartPage() {
  return <CartView />;
}
