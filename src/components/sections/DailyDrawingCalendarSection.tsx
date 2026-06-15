import { loadDrawings } from '@/lib/content/loadDrawings';
import { DailyDrawingClient } from './DailyDrawingClient';

export async function DailyDrawingCalendarSection() {
  const drawings = loadDrawings();

  return (
    <section className="py-16 relative z-20">
      <div className="mb-10">
        <h2 className="text-2xl font-medium mb-2">Daily Drawings</h2>
        <p className="text-neutral-500">My commitment to sketching something new every single day.</p>
      </div>

      <DailyDrawingClient items={drawings} />
    </section>
  );
}
