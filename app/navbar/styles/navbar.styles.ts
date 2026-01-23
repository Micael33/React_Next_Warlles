import styled from 'styled-components';

export const NavbarContainer = styled.nav`
  display: flex;
  width: fit-content;
  border-radius: 4px;
  overflow: hidden;
  font-family: Arial, sans-serif;
`;

export const Logo = styled.div`
  background-color: #6fd3cf;
  color: white;
  padding: 10px 20px;
  font-weight: bold;
`;

export const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  background-color: #2f66b3;
`;

export const NavItem = styled.li`
  a {
    display: block;
    padding: 10px 16px;
    color: white;
    text-decoration: none;
    font-size: 14px;
  }

  a:hover {
    background-color: #244f8a;
  }
`;
