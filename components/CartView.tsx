"use client";

import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import { theme } from "@/lib/theme";
import { useCart } from "@/lib/cart-context";
import {
  BodyText,
  EmptyState,
  PageContainer,
  PrimaryLink,
  SectionTitle,
  SubTitle,
} from "@/components/styled/shared";

const CartList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CartItemRow = styled.li`
  display: grid;
  grid-template-columns: 5rem 1fr;
  gap: 0.75rem 1rem;
  align-items: center;
  padding: 1rem;
  border: 1px solid ${theme.colors.border};
  border-radius: 0.75rem;
  background: ${theme.colors.surface};

  @media (min-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 6rem 1fr auto;
    gap: 1rem;
  }
`;

const ItemActions = styled.div`
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  @media (min-width: ${theme.breakpoints.sm}) {
    grid-column: auto;
    justify-content: flex-end;
  }
`;

const ItemImageWrap = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 0.5rem;
  overflow: hidden;
  background: ${theme.colors.imageBg};

  img {
    object-fit: contain;
    padding: 0.5rem;
  }
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`;

const ItemTitle = styled(Link)`
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${theme.colors.text};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const ItemMeta = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: ${theme.colors.textMuted};
`;

const LineTotal = styled.p`
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${theme.colors.text};
  white-space: nowrap;
`;

const QuantityControl = styled.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${theme.colors.borderDark};
  border-radius: 0.5rem;
  overflow: hidden;
`;

const QuantityButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: none;
  background: ${theme.colors.surface};
  color: ${theme.colors.text};
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: ${theme.colors.hero};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const QuantityValue = styled.span`
  min-width: 2.25rem;
  padding: 0 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  text-align: center;
  color: ${theme.colors.text};
`;

const RemoveButton = styled.button`
  border: none;
  background: transparent;
  color: ${theme.colors.textMuted};
  font-size: 0.875rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;

  &:hover {
    color: ${theme.colors.text};
  }
`;

const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid ${theme.colors.border};
`;

const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.125rem;
  font-weight: 700;
  color: ${theme.colors.text};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
`;

const CheckoutButton = styled.button`
  padding: 0.625rem 1.25rem;
  border: none;
  border-radius: 0.5rem;
  background: ${theme.colors.primary};
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, opacity 0.2s;

  &:hover:not(:disabled) {
    background: ${theme.colors.primaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ClearCartButton = styled.button`
  padding: 0.625rem 1.25rem;
  border: 1px solid ${theme.colors.borderDark};
  border-radius: 0.5rem;
  background: transparent;
  color: ${theme.colors.text};
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s, border-color 0.2s;

  &:hover {
    border-color: ${theme.colors.text};
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export default function CartView() {
  const { items, totalPrice, removeItem, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <PageContainer>
        <SectionTitle>Cart</SectionTitle>
        <EmptyState style={{ marginTop: "2rem" }}>
          <SubTitle>Your cart is empty</SubTitle>
          <BodyText>Add products from the catalogue to see them here.</BodyText>
          <PrimaryLink href="/products">Browse Products</PrimaryLink>
        </EmptyState>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionTitle>Cart</SectionTitle>

      <CartList>
        {items.map((item) => (
          <CartItemRow key={item.id}>
            <ItemImageWrap>
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                sizes="96px"
              />
            </ItemImageWrap>
            <ItemInfo>
              <ItemTitle href={`/products/${item.id}`}>{item.title}</ItemTitle>
              <ItemMeta>${item.price.toFixed(2)} each</ItemMeta>
            </ItemInfo>
            <ItemActions>
              <QuantityControl aria-label={`Quantity for ${item.title}`}>
                <QuantityButton
                  type="button"
                  aria-label={`Decrease quantity of ${item.title}`}
                  disabled={item.quantity <= 1}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  −
                </QuantityButton>
                <QuantityValue aria-live="polite">{item.quantity}</QuantityValue>
                <QuantityButton
                  type="button"
                  aria-label={`Increase quantity of ${item.title}`}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </QuantityButton>
              </QuantityControl>
              <LineTotal>${(item.price * item.quantity).toFixed(2)}</LineTotal>
              <RemoveButton type="button" onClick={() => removeItem(item.id)}>
                Remove
              </RemoveButton>
            </ItemActions>
          </CartItemRow>
        ))}
      </CartList>

      <Summary>
        <TotalRow>
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </TotalRow>
        <Actions>
          <CheckoutButton type="button" disabled>
            Checkout
          </CheckoutButton>
          <ClearCartButton type="button" onClick={clearCart}>
            Clear cart
          </ClearCartButton>
        </Actions>
      </Summary>
    </PageContainer>
  );
}
