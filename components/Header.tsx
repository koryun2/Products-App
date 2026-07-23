"use client";

import styled from "styled-components";
import Link from "next/link";
import CartButton from "@/components/CartButton";
import { theme } from "@/lib/theme";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
];

const HeaderBar = styled.header`
  background: ${theme.colors.surface};
`;

const HeaderInner = styled.div`
  max-width: 80rem;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
`;

const Logo = styled(Link)`
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.text};
  text-decoration: none;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  font-size: 0.9375rem;
  font-weight: 500;
  color: ${theme.colors.text};
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`;

export default function Header() {
  return (
    <HeaderBar>
      <HeaderInner>
        <Logo href="/">Luma</Logo>
        <Nav>
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
          <CartButton />
        </Nav>
      </HeaderInner>
    </HeaderBar>
  );
}
