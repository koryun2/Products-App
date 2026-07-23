"use client";

import styled from "styled-components";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { theme } from "@/lib/theme";

interface ProductSearchFormProps {
  initialQuery?: string;
}

const Form = styled.form`
  display: flex;
  width: 100%;
  max-width: 36rem;
  gap: 0.5rem;
`;

const VisuallyHidden = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

const Input = styled.input`
  flex: 1;
  padding: 0.625rem 1rem;
  border: 1px solid ${theme.colors.borderDark};
  border-radius: 0.5rem;
  background: ${theme.colors.surface};
  font-size: 0.875rem;
  color: ${theme.colors.text};
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: ${theme.colors.textLight};
    box-shadow: 0 0 0 3px ${theme.colors.border};
  }
`;

const SubmitButton = styled.button`
  padding: 0.625rem 1.25rem;
  border: none;
  border-radius: 0.5rem;
  background: ${theme.colors.primary};
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${theme.colors.primaryHover};
  }
`;

export default function ProductSearchForm({
  initialQuery = "",
}: ProductSearchFormProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuery = query.trim();
    const params = new URLSearchParams();

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    }

    params.set("page", "1");
    router.push(`/products?${params.toString()}`);
  }

  return (
    <Form onSubmit={handleSubmit}>
      <VisuallyHidden htmlFor="product-search">Search products</VisuallyHidden>
      <Input
        id="product-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products..."
      />
      <SubmitButton type="submit">Search</SubmitButton>
    </Form>
  );
}
