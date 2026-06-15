import { SectionConfig } from '@/types/content';
import { AboutSection } from './AboutSection';
// import { GallerySection } from './GallerySection';
// import { ProjectSection } from './ProjectSection';
import { DailyDrawingCalendarSection } from './DailyDrawingCalendarSection';

export async function SectionRenderer({ section }: { section: SectionConfig }) {
  switch (section.type) {
    case 'about':
      return <AboutSection />;
    // case 'gallery':
    //   return <GallerySection folder={section.folder} title={section.title} description={section.description} />;
    // case 'projects':
    //   return <ProjectSection />;
    case 'daily-drawings':
      return <DailyDrawingCalendarSection />;
    default:
      return (
        <section className="py-12 text-neutral-500">
          Unknown section type: {(section as any).type}
        </section>
      );
  }
}
