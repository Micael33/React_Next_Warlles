'use client';

import {
  CardContainer,
  CardImage,
  CardBody,
  CardTitle,
  CardDescription,
  CardButton,
} from '../styles/cards.styles';

export function Card() {
  return (
    <CardContainer>
      <CardImage>Image</CardImage>

      <CardBody>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description.</CardDescription>
        <CardButton>Button</CardButton>
      </CardBody>
    </CardContainer>
  );
}
