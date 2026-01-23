import styled from 'styled-components';

export const PageContainer = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const LoginBox = styled.div`
  background-color: #fff3e0;
  border: 2px solid #ffcc80;
  padding: 30px;
  width: 320px;
`;

export const LoginTitle = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Label = styled.label`
  font-size: 14px;
`;

export const Input = styled.input`
  padding: 6px;
  border: 1px solid #ff9800;
  outline: none;
`;

export const Button = styled.button`
  margin-top: 10px;
  padding: 8px;
  background-color: #ff9800;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: #f57c00;
  }
`;
