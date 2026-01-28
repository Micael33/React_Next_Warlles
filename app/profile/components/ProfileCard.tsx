'use client';

import {
  PageContainer,
  ProfileContainer,
  ProfileHeader,
  ProfileContent,
  Avatar,
  Info,
  Name,
  InfoText,
} from '../styles/profile.styles';

export function ProfileCard() {
  return (
    <PageContainer>
      <ProfileContainer>
        <ProfileHeader>8. Profile Page</ProfileHeader>

        <ProfileContent>
          <Avatar>Photo</Avatar>

          <Info>
            <Name>John Doe</Name>
            <InfoText>Email: john@example.com</InfoText>
            <InfoText>Location: São Paulo, Brazil</InfoText>
          </Info>
        </ProfileContent>
      </ProfileContainer>
    </PageContainer>
  );
}
