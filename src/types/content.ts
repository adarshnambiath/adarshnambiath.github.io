import { z } from 'zod';

export const AboutSchema = z.object({
  title: z.string().optional(),
  content: z.string(),
  imageUrl: z.string().optional(),
});

export const ProjectSchema = z.object({
  title: z.string(),
  description: z.string(),
  technologies: z.array(z.string()).optional(),
  link: z.string().optional(),
  coverImage: z.string(),
});

export const SectionConfigSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('about') }),
  z.object({ type: z.literal('daily-drawings') }),
  z.object({ 
    type: z.literal('gallery'), 
    folder: z.string(),
    title: z.string().optional(),
    description: z.string().optional()
  }),
  z.object({ type: z.literal('projects') }),
]);
export type SectionConfig = z.infer<typeof SectionConfigSchema>;

export const HomepageSchema = z.object({
  sections: z.array(SectionConfigSchema),
});

export type AboutData = z.infer<typeof AboutSchema>;
export type ProjectData = z.infer<typeof ProjectSchema> & { id: string };

export interface GalleryImage {
  src: string;
  name: string;
}

export interface GalleryData {
  folder: string;
  title?: string;
  description?: string;
  images: GalleryImage[];
}

export interface DailyDrawing {
  drawingNumber: number;
  date: string;
  src: string;
}