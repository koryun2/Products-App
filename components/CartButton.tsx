"use client";

import styled from "styled-components";
import Link from "next/link";
import CartIcon from "@/components/icons/CartIcon";
import { theme } from "@/lib/theme";
import { useCart } from "@/lib/cart-context";

const CartLink = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  background: transparent;
  border: none;
  color: ${theme.colors.text};
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`;

const Badge = styled.span`
  position: absolute;
  top: -0.2rem;
  right: -0.35rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1rem;
  height: 1rem;
  padding: 0 0.2rem;
  border-radius: 9999px;
  background: ${theme.colors.text};
  color: #fff;
  font-size: 0.625rem;
  font-weight: 700;
  line-height: 1;
`;

export default function CartButton() {
  const { totalItems } = useCart();

  return (
    <CartLink href="/cart" aria-label={`Cart, ${totalItems} items`}>
      <CartIcon size={20} />
      {totalItems > 0 ? <Badge>{totalItems}</Badge> : null}
    </CartLink>
  );
}
