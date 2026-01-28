import styled from 'styled-components';

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Arial, sans-serif;
`;

export const LayoutBox = styled.div`
  display: flex;
  width: 520px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #ddd;
`;

export const LeftColumn = styled.div`
  width: 180px;
  background: linear-gradient(180deg, #2f56b0, #1e3c85);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

export const RightColumn = styled.div`
  flex: 1;
  background-color: #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;
`;
