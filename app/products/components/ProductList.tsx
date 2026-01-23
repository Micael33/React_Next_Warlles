'use client';

import {
  ProductListContainer,
  ProductItem,
  ProductImage,
  ProductInfo,
  ProductName,
  ProductPrice,
  BuyButton,
} from '../styles/product.style';

export function ProductList() {
  return (
    <ProductListContainer>
      <h3 style={{ marginBottom: '10px', fontSize: '14px' }}>
        5. Product List
      </h3>

      <ProductItem>
        <ProductImage>Image</ProductImage>
        <ProductInfo>
          <ProductName>Product Name</ProductName>
          <ProductPrice>R$ 99,90</ProductPrice>
        </ProductInfo>
        <BuyButton>Buy</BuyButton>
      </ProductItem>

      <ProductItem>
        <ProductImage>Image</ProductImage>
        <ProductInfo>
          <ProductName>Product Name</ProductName>
          <ProductPrice>R$ 99,90</ProductPrice>
        </ProductInfo>
        <BuyButton>Buy</BuyButton>
      </ProductItem>

      <ProductItem>
        <ProductImage>Image</ProductImage>
        <ProductInfo>
          <ProductName>Product Name</ProductName>
          <ProductPrice>R$ 99,90</ProductPrice>
        </ProductInfo>
        <BuyButton>Buy</BuyButton>
      </ProductItem>
    </ProductListContainer>
  );
}
