"use client";

import styled from "styled-components";
import CartIcon from "@/components/icons/CartIcon";
import { useCart } from "@/lib/cart-context";
import { theme } from "@/lib/theme";
import type { Product } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
  variant?: "icon" | "full";
}

const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  border: none;
  background: transparent;
  color: ${theme.colors.text};
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`;

const FullButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
  padding: 0;
  border: none;
  background: transparent;
  color: ${theme.colors.text};
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`;

const IconWrap = styled.span`
  position: relative;
  display: inline-flex;
`;

const QuantityBadge = styled.span`
  position: absolute;
  top: -0.35rem;
  right: -0.5rem;
  min-width: 1rem;
  height: 1rem;
  padding: 0 0.2rem;
  border-radius: 9999px;
  background: ${theme.colors.text};
  color: ${theme.colors.background};
  font-size: 0.625rem;
  font-weight: 700;
  line-height: 1rem;
  text-align: center;
`;

export default function AddToCartButton({
  product,
  variant = "icon",
}: AddToCartButtonProps) {
  const { addItem, items } = useCart();
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity ?? 0;
  const inCart = quantity > 0;

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    addItem(product);
  }

  if (variant === "full") {
    const label = inCart
      ? quantity > 1
        ? `In cart (${quantity})`
        : "In cart"
      : "Add to cart";

    return (
      <FullButton
        type="button"
        onClick={handleClick}
        aria-label={
          inCart
            ? `${label}. Add another to cart`
            : `Add ${product.title} to cart`
        }
      >
        <CartIcon size={20} />
        {label}
      </FullButton>
    );
  }

  return (
    <IconButton
      type="button"
      onClick={handleClick}
      aria-label={
        inCart
          ? `${product.title} in cart, quantity ${quantity}. Add another`
          : `Add ${product.title} to cart`
      }
    >
      <IconWrap>
        <CartIcon size={20} />
        {inCart ? <QuantityBadge>{quantity}</QuantityBadge> : null}
      </IconWrap>
    </IconButton>
  );
}
