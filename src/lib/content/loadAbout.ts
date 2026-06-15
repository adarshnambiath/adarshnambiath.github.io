import fs from 'fs';
import path from 'path';
import { AboutSchema, AboutData } from '@/types/content';

export function loadAbout(): AboutData {
  const filePath = path.join(process.cwd(), 'content', 'about.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContents);
  
  return AboutSchema.parse(data);
}