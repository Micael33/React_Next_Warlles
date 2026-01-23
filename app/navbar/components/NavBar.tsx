'use client';

import {
  NavbarContainer,
  Logo,
  NavLinks,
  NavItem,
} from '../styles/navbar.styles';

export default function Navbar() {
  return (
    <NavbarContainer>
      <Logo>Logo</Logo>

      <NavLinks>
        <NavItem><a href='/'>Home</a></NavItem>
        <NavItem><a href="/sobre">About</a></NavItem>
        <NavItem><a href="#">Services</a></NavItem>
        <NavItem><a href="#">Contact</a></NavItem>
      </NavLinks>
    </NavbarContainer>
  );
}
