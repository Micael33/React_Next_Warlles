import styled from 'styled-components';

export const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
`;

export const SidebarContainer = styled.aside`
  width: 180px;
  background-color: #6b63d8;
  color: white;
  padding: 16px 0;
`;

export const SidebarTitle = styled.h3`
  text-align: center;
  margin-bottom: 16px;
  font-size: 14px;
`;

export const MenuList = styled.ul`
  list-style: none;
`;

export const MenuItem = styled.li<{ $active?: boolean }>`
  padding: 10px 16px;
  font-size: 13px;
  cursor: pointer;
  background-color: ${({ $active }) =>
    $active ? '#584fc7' : 'transparent'};

  &:hover {
    background-color: #584fc7;
  }
`;

export const ContentContainer = styled.main`
  flex: 1;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
`;
