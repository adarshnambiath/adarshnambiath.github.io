import fs from 'fs';
import path from 'path';
import { GalleryData } from '@/types/content';

export function loadGallery(folder: string, title?: string, description?: string): GalleryData {
  const galleryDir = path.join(process.cwd(), 'public', 'galleries', folder);
  
  if (!fs.existsSync(galleryDir)) {
    return { folder, title, description, images: [] };
  }

  const fileNames = fs.readdirSync(galleryDir).filter(name => /\.(jpg|jpeg|png|webp|gif)$/i.test(name));
  
  const images = fileNames.map(fileName => {
    return {
      name: fileName.replace(/\.[^/.]+$/, '').replace(/-/g, ' '),
      src: `/galleries/${folder}/${fileName}`
    };
  });
  
  // Optionally sort alphabetically by filename
  images.sort((a, b) => a.name.localeCompare(b.name));
  
  return {
    folder,
    title,
    description,
    images
  };
}