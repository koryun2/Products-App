import styled from "styled-components";
import { theme } from "@/lib/theme";

export const filledImageStyles = `
  & img {
    object-fit: contain;
  }
`;

export const ImageFrame = styled.div<{ $padding?: string }>`
  position: relative;
  overflow: hidden;
  background: ${theme.colors.imageBg};

  ${filledImageStyles}

  & img {
    padding: ${({ $padding }) => $padding ?? "1rem"};
    transition: transform 0.2s ease;
  }
`;

export const SquareImageFrame = styled(ImageFrame)`
  aspect-ratio: 1;
  width: 100%;
`;
