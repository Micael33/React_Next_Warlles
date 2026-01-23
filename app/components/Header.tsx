'use client';

import { HeaderContainer } from '../styles/layout.styles';

export default function Header() {
  return (
    <HeaderContainer>
      <h1>Minha Página</h1>

      <nav>
        <a href="#">Home</a>{' '}
        <a href="#">Sobre</a>{' '}
        <a href="#">Contato</a>
      </nav>
    </HeaderContainer>
  );
}
