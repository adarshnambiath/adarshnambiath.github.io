import fs from 'fs';
import path from 'path';
import { DailyDrawing } from '@/types/content';

export function loadDrawings(): DailyDrawing[] {
  const drawingsDir = path.join(
    process.cwd(),
    'public',
    'drawings'
  );

  if (!fs.existsSync(drawingsDir)) {
    return [];
  }

  const fileNames = fs
    .readdirSync(drawingsDir)
    .filter((name) =>
      /\.(jpg|jpeg|png|webp|gif)$/i.test(name)
    );

  const drawings: DailyDrawing[] = [];

  for (const fileName of fileNames) {
    const match = fileName.match(
      /^(\d+)-(\d{4}-\d{2}-\d{2})/
    );

    if (!match) {
      console.warn(
        `Skipping invalid drawing filename: ${fileName}`
      );
      continue;
    }

    drawings.push({
      drawingNumber: Number(match[1]),
      date: match[2],
      src: `/drawings/${fileName}`,
    });
  }

  return drawings.sort(
    (a, b) => a.drawingNumber - b.drawingNumber
  );
}