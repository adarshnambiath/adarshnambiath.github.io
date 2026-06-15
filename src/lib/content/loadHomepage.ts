import fs from 'fs';
import path from 'path';
import { HomepageSchema } from '@/types/content';
import { z } from 'zod';

export function loadHomepage() {
  const filePath = path.join(process.cwd(), 'content', 'homepage.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContents);
  
  return HomepageSchema.parse(data);
}