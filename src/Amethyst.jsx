import React from 'react';
import AlbumStory from './components/albumStory.jsx';

const verticalVideoSrc =
  'https://padilla-media.s3.amazonaws.com/blog/video/LiquidDnBVideoVerticalVideoOnlyCompressed.mp4';
const horizontalVideoSrc =
  'https://padilla-media.s3.amazonaws.com/blog/video/LiquidDnBVideoOnly16-9.mp4';

const audioSrc =
  'https://padilla-media.s3.amazonaws.com/blog/images/LiquidDnBMastered.mp3';

const horizontalBgImageSrc =
  'https://padilla-media.s3.amazonaws.com/blog/images/LiquidDnBHorizontalImage.jpg';
const verticalBgImageSrc =
  'https://padilla-media.s3.amazonaws.com/blog/images/LiquidDnBVerticalImage.jpg';

const Amethyst = () => {
  return (
    <AlbumStory
      verticalVideoSrc={verticalVideoSrc}
      horizontalVideoSrc={horizontalVideoSrc}
      audioSrc={audioSrc}
      horizontalBgImageSrc={horizontalBgImageSrc}
      verticalBgImageSrc={verticalBgImageSrc}
    />
  );
};

export default Amethyst;
