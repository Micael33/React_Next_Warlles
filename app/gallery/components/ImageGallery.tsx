'use client';

import {
  PageContainer,
  GalleryContainer,
  GalleryTitle,
  Grid,
  ImageBox,
} from '../styles/gallery.styles';

export function ImageGallery() {
  return (
    <PageContainer>
      <GalleryContainer>
        <GalleryTitle>9. Image Gallery</GalleryTitle>

        <Grid>
          <ImageBox>Photo</ImageBox>
          <ImageBox>Photo</ImageBox>
          <ImageBox>Photo</ImageBox>
          <ImageBox>Photo</ImageBox>
          <ImageBox>Photo</ImageBox>
          <ImageBox>Photo</ImageBox>
        </Grid>
      </GalleryContainer>
    </PageContainer>
  );
}
