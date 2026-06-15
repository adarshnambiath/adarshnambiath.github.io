import Image from 'next/image';
import { loadGallery } from '@/lib/content/loadGallery';

export async function GallerySection({ folder, title, description }: { folder: string, title?: string, description?: string }) {
  const data = loadGallery(folder, title, description);
  
  if (data.images.length === 0) return null;

  return (
    <section className="py-16">
      <div className="mb-10">
        {data.title && <h2 className="text-2xl font-medium mb-2">{data.title}</h2>}
        {data.description && <p className="text-neutral-500">{data.description}</p>}
      </div>

      <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
        {data.images.map((img, idx) => (
          <div key={idx} className="break-inside-avoid relative group">
            <div className="relative w-full overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900" style={{ paddingBottom: '133%' /* approximate ratio for gallery images */ }}>
              <Image 
                src={img.src} 
                alt={img.name} 
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 py-4 px-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-lg">
              <p className="text-white text-sm capitalize">{img.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
