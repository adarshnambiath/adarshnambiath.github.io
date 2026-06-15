import { DailyDrawingCalendarSection } from '@/components/sections/DailyDrawingCalendarSection';
import { Navbar } from '@/components/navigation/Navbar';

export default function DailyPage() {
  return (
    <>
      <Navbar animated={false} />

      {/* Added pt-24 to avoid overlap with fixed navbar */}
      <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 min-h-screen pt-24">
        <main className="max-w-8xl mx-auto px-6 sm:px-12 md:px-24">
          <DailyDrawingCalendarSection />
        </main>
      </div>
    </>
  );
}