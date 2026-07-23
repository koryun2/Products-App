"use client";

import {
  BodyText,
  PageTitle,
  PrimaryLink,
  StatusCode,
  StatusPage,
} from "@/components/styled/shared";

interface StatusViewProps {
  code?: string;
  title: string;
  message: string;
  linkHref: string;
  linkLabel: string;
}

export default function StatusView({
  code = "404",
  title,
  message,
  linkHref,
  linkLabel,
}: StatusViewProps) {
  return (
    <StatusPage>
      <StatusCode>{code}</StatusCode>
      <PageTitle>{title}</PageTitle>
      <BodyText>{message}</BodyText>
      <PrimaryLink href={linkHref}>{linkLabel}</PrimaryLink>
    </StatusPage>
  );
}
