import styled from 'styled-components';

export const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
`;

export const Sidebar = styled.aside`
  width: 180px;
  background-color: #2f66b3;
  color: white;
  padding: 16px;
`;

export const SidebarTitle = styled.h3`
  font-size: 14px;
  margin-bottom: 16px;
`;

export const MenuItem = styled.p`
  font-size: 13px;
  padding: 8px 0;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const Main = styled.div`
  flex: 1;
  background-color: #f2f2f2;
`;

export const Header = styled.header`
  background-color: #ffffff;
  padding: 12px 20px;
  border-bottom: 1px solid #ddd;
  font-weight: bold;
`;

export const CardsContainer = styled.div`
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;

export const InfoCard = styled.div`
  background-color: white;
  border-radius: 6px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

export const CardTitle = styled.p`
  font-size: 13px;
  margin-bottom: 8px;
  color: #555;
`;

export const CardValue = styled.p`
  font-size: 20px;
  font-weight: bold;
`;
