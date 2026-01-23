'use client';

import {
  LoginBox,
  LoginTitle,
  Form,
  Label,
  Input,
  Button,
} from '../styles/login.styles';

export default function LoginForm() {
  return (
    <LoginBox>
      <LoginTitle>Login</LoginTitle>

      <Form>
        <div>
          <Label>Email:</Label>
          <Input type="email" />
        </div>

        <div>
          <Label>Password:</Label>
          <Input type="password" />
        </div>

        <Button type="submit">Login</Button>
      </Form>
    </LoginBox>
  );
}
