import { loadHomepage } from '@/lib/content/loadHomepage';
import { SectionRenderer } from '@/components/sections/SectionRenderer';

export default async function Home() {
  const pageData = loadHomepage();

  const heroSection = pageData.sections[0];
  const remainingSections = pageData.sections.slice(1);

  return (
    <>
      <SectionRenderer section={heroSection} />

      <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50">
        <main className="max-w-8xl mx-auto px-6 sm:px-12 md:px-24 divide-y divide-neutral-100 dark:divide-neutral-900">
          {remainingSections.map((section, idx) => (
            <SectionRenderer key={idx} section={section} />
          ))}
        </main>
      </div>
    </>
  );
}