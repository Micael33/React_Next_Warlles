'use client';

import { useState } from 'react';
import {
  LayoutContainer,
  SidebarContainer,
  SidebarTitle,
  MenuList,
  MenuItem,
  ContentContainer,
} from '../styles/sidebar.styles';

export function Sidebar() {
  const [active, setActive] = useState('Dashboard');

  return (
    <LayoutContainer>
      <SidebarContainer>
        <SidebarTitle>Sidebar</SidebarTitle>

        <MenuList>
          {['Dashboard', 'Profile', 'Messages', 'Settings'].map((item) => (
            <MenuItem
              key={item}
              $active={active === item}
              onClick={() => setActive(item)}
            >
              {item}
            </MenuItem>
          ))}
        </MenuList>
      </SidebarContainer>

      <ContentContainer>
        {active}
      </ContentContainer>
    </LayoutContainer>
  );
}
