import fs from 'fs';
import path from 'path';

import { WorkGalleryClient } from './WorkGalleryClient';

const IMAGE_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
];

const VIDEO_EXTENSIONS = [
  '.mp4',
  '.mov',
  '.webm',
];

export async function WorkGallerySection() {
  const workDir = path.join(
    process.cwd(),
    'public',
    'work'
  );

  const files = fs
    .readdirSync(workDir)
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();

      return (
        IMAGE_EXTENSIONS.includes(ext) ||
        VIDEO_EXTENSIONS.includes(ext)
      );
    })
    .sort();

  const media: {
  src: string;
  type: 'image' | 'video';
  title: string;
}[] = files.map((file) => {
    const ext = path.extname(file).toLowerCase();

    return {
      src: `/work/${file}`,
      type: VIDEO_EXTENSIONS.includes(ext)
        ? 'video'
        : 'image',
      title: path
        .basename(file, ext)
        .toLowerCase(),
    };
  });

  return <WorkGalleryClient media={media} />;
}