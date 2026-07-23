"use client";

import { useEffect } from "react";
import {
  ActionButton,
  BodyText,
  StatusPage,
  SubTitle,
} from "@/components/styled/shared";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage>
      <SubTitle>Failed to load products</SubTitle>
      <BodyText>
        Something went wrong while fetching the catalogue. Please try again.
      </BodyText>
      <ActionButton type="button" onClick={reset}>
        Try again
      </ActionButton>
    </StatusPage>
  );
}
