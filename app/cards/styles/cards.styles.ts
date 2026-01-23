import styled from 'styled-components';

export const CardsContainer = styled.section`
  display: flex;
  gap: 20px;
`;

export const CardContainer = styled.div`
  width: 180px;
  border-radius: 6px;
  overflow: hidden;
  font-family: Arial, sans-serif;
  background-color: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
`;

export const CardImage = styled.div`
  background-color: #6aa9ff;
  color: white;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

export const CardBody = styled.div`
  padding: 12px;
  text-align: center;
`;

export const CardTitle = styled.h3`
  font-size: 14px;
  margin-bottom: 6px;
`;

export const CardDescription = styled.p`
  font-size: 12px;
  color: #555;
  margin-bottom: 10px;
`;

export const CardButton = styled.button`
  background-color: #6aa9ff;
  color: white;
  border: none;
  padding: 6px 12px;
  font-size: 12px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #4f8fe0;
  }
`;
