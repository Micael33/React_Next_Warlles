'use client';

import {
  LayoutContainer,
  Sidebar,
  SidebarTitle,
  MenuItem,
  Main,
  Header,
  CardsContainer,
  InfoCard,
  CardTitle,
  CardValue,
} from '../styles/dashboard.styles';

export function Dashboard() {
  return (
    <LayoutContainer>
      <Sidebar>
        <SidebarTitle>Menu</SidebarTitle>
        <MenuItem>Home</MenuItem>
        <MenuItem>Reports</MenuItem>
        <MenuItem>Settings</MenuItem>
      </Sidebar>

      <Main>
        <Header>Dashboard</Header>

        <CardsContainer>
          <InfoCard>
            <CardTitle>Users</CardTitle>
            <CardValue>1200</CardValue>
          </InfoCard>

          <InfoCard>
            <CardTitle>Sales</CardTitle>
            <CardValue>R$ 25k</CardValue>
          </InfoCard>

          <InfoCard>
            <CardTitle>Tasks</CardTitle>
            <CardValue>18</CardValue>
          </InfoCard>
        </CardsContainer>
      </Main>
    </LayoutContainer>
  );
}
