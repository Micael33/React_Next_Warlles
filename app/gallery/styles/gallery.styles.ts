import styled from 'styled-components';

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Arial, sans-serif;
`;

export const GalleryContainer = styled.div`
  width: 360px;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 16px;
  background-color: #ffffff;
`;

export const GalleryTitle = styled.h3`
  font-size: 14px;
  margin-bottom: 12px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
`;

export const ImageBox = styled.div`
  height: 70px;
  border-radius: 4px;
  background-color: #60a5fa;
  color: white;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:nth-child(2) {
    background-color: #f97316;
  }

  &:nth-child(3) {
    background-color: #34d399;
  }

  &:nth-child(4) {
    background-color: #a78bfa;
  }

  &:nth-child(5) {
    background-color: #facc15;
    color: #333;
  }

  &:nth-child(6) {
    background-color: #fb7185;
  }
`;
