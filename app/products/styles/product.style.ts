import styled from 'styled-components';

export const ProductListContainer = styled.div`
  width: 320px;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 12px;
  font-family: Arial, sans-serif;
  background-color: #ffffff;
`;

export const ProductItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;

  &:not(:last-child) {
    border-bottom: 1px solid #eee;
  }
`;

export const ProductImage = styled.div`
  width: 50px;
  height: 40px;
  background-color: #8b5cf6;
  color: white;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
`;

export const ProductInfo = styled.div`
  flex: 1;
  margin-left: 10px;
`;

export const ProductName = styled.p`
  font-size: 13px;
  font-weight: bold;
`;

export const ProductPrice = styled.p`
  font-size: 12px;
  color: #333;
`;

export const BuyButton = styled.button`
  background-color: #6fcf97;
  color: white;
  border: none;
  padding: 4px 10px;
  font-size: 12px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #57b87c;
  }
`;
