import { AboutSection } from '@/components/sections/AboutSection';
import { DailyDrawingCalendarSection } from '@/components/sections/DailyDrawingCalendarSection';
import { Navbar } from '@/components/navigation/Navbar';

export default function Home() {
  return (
    <>
      <Navbar animated={true} />
      <AboutSection />

      {/* <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 border-t border-neutral-900">
        <main className="max-w-8xl mx-auto px-6 sm:px-12 md:px-24">
          <DailyDrawingCalendarSection />
        </main>
      </div> */}
    </>
  );
}