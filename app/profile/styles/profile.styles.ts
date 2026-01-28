import styled from 'styled-components';

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Arial, sans-serif;
`;

export const ProfileContainer = styled.div`
  width: 360px;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 16px;
  background-color: #ffffff;
`;

export const ProfileHeader = styled.h3`
  font-size: 14px;
  margin-bottom: 12px;
`;

export const ProfileContent = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Avatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #666;
`;

export const Info = styled.div`
  font-size: 12px;
`;

export const Name = styled.p`
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 4px;
`;

export const InfoText = styled.p`
  margin-bottom: 2px;
`;
