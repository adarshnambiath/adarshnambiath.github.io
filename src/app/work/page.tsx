import { Navbar } from '@/components/navigation/Navbar';
import { WorkGallerySection } from '@/components/sections/WorkGallerySection';

export default function WorkPage() {
  return (
    <>
      <Navbar animated={false} />

      <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 min-h-screen pt-32 pb-24">
        <main className="max-w-none mx-auto px-6">
          <WorkGallerySection />
        </main>
      </div>
    </>
  );
}