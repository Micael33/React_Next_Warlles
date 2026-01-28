'use client';

import {
  PageContainer,
  LayoutBox,
  LeftColumn,
  RightColumn,
} from '../styles/columns.styles';

export function TwoColumnLayout() {
  return (
    <PageContainer>
      <LayoutBox>
        <LeftColumn>User Info</LeftColumn>
        <RightColumn>Additional Content</RightColumn>
      </LayoutBox>
    </PageContainer>
  );
}
