import { Navbar } from '@/components/navigation/Navbar';

export default function WorkPage() {
  return (
    <>
      <Navbar animated={false} />

      <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 min-h-screen pt-32 pb-24">
        <main className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-3xl font-medium tracking-tight">Work in progress</h1>
          <p className="mt-4 text-neutral-500 dark:text-neutral-400">
            Check back later to see my highlighted projects.
          </p>
        </main>
      </div>
    </>
  );
}