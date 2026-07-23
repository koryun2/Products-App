"use client";

import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { useCart } from "@/lib/cart-context";
import { theme } from "@/lib/theme";
import type { Product } from "@/lib/types";
import { SquareImageFrame } from "@/components/styled/image";

interface ProductCardProps {
  product: Product;
}

const Card = styled.article<{ $inCart?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 0.375rem;
  background: ${theme.colors.surface};
  border: 1px solid
    ${({ $inCart }) => ($inCart ? theme.colors.text : theme.colors.border)};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ $inCart }) =>
      $inCart ? theme.colors.text : theme.colors.borderDark};
  }
`;

const ProductLink = styled(Link)`
  display: contents;
  color: inherit;
  text-decoration: none;
`;

const CardContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
`;

const CartButtonWrap = styled.div`
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 2;
`;

const InCartLabel = styled.span`
  display: inline-flex;
  align-self: flex-start;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  background: ${theme.colors.text};
  color: ${theme.colors.background};
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const CardBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
`;

const Title = styled.h2`
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${theme.colors.text};
  margin: 0;
`;

const Category = styled.p`
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${theme.colors.textLight};
  margin: 0;
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
`;

const Price = styled.span`
  font-size: 1rem;
  font-weight: 700;
  color: ${theme.colors.text};
`;

const Rating = styled.span`
  font-size: 0.875rem;
  color: ${theme.colors.rating};
`;

export default function ProductCard({ product }: ProductCardProps) {
  const { items } = useCart();
  const quantity =
    items.find((item) => item.id === product.id)?.quantity ?? 0;
  const inCart = quantity > 0;

  return (
    <Card $inCart={inCart}>
      <CartButtonWrap>
        <AddToCartButton product={product} />
      </CartButtonWrap>

      <ProductLink href={`/products/${product.id}`}>
        <CardContent>
          <SquareImageFrame>
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </SquareImageFrame>
          <CardBody>
            {inCart ? (
              <InCartLabel>
                In cart{quantity > 1 ? ` · ${quantity}` : ""}
              </InCartLabel>
            ) : null}
            <Title>{product.title}</Title>
            <Category>{product.category}</Category>
            <Meta>
              <Price>${product.price.toFixed(2)}</Price>
              <Rating>★ {product.rating.toFixed(1)}</Rating>
            </Meta>
          </CardBody>
        </CardContent>
      </ProductLink>
    </Card>
  );
}
