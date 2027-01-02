'use client';

import { useState } from 'react';

interface MediaItem {
  src: string;
  type: 'image' | 'video';
  title: string;
}

export function WorkGalleryClient({
  media,
}: {
  media: MediaItem[];
}) {
  const [selected, setSelected] =
    useState<MediaItem | null>(null);

  return (
    <>
      <section>
        <div className="mb-16">
          <h1 className="text-4xl font-light tracking-tight">
            some of my work
          </h1>
        </div>

        <div
          className="
            columns-2
            lg:columns-3
            gap-4
            space-y-7
          "
        >
          {media.map((item) => (
            <div
              key={item.src}
              className="
                break-inside-avoid
                cursor-pointer
                group
              "
              onClick={() =>
                setSelected(item)
              }
            >
              <div
                className="
                  overflow-hidden
                  rounded-2xl
                  bg-neutral-100
                  dark:bg-neutral-900
                "
              >
                {item.type === 'image' ? (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="
                      w-full
                      h-auto
                      block
                      transition-transform
                      duration-500
                      group-hover:scale-[1.015]
                    "
                  />
                ) : (
                  <video
                    src={item.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="
                      w-full
                      h-auto
                      block
                    "
                  />
                )}
              </div>

              <p
                className="
                  mt-3
                  text-sm
                  text-neutral-500
                  lowercase
                  tracking-wide
                "
              >
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="
            fixed
            inset-0
            z-[9999]
            bg-black/90
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-6
          "
          onClick={() =>
            setSelected(null)
          }
        >
          <button
            className="
              absolute
              top-6
              right-6
              text-white
              text-2xl
              hover:text-neutral-300
                transition-colors
                cursor-pointer
            "
          >
            ×
          </button>

          <div
            className="
              max-w-[95vw]
              max-h-[95vh]
            "
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            {selected.type ===
            'image' ? (
              <img
                src={selected.src}
                alt={selected.title}
                className="
                  max-w-[95vw]
                  max-h-[85vh]
                  object-contain
                "
              />
            ) : (
              <video
                src={selected.src}
                autoPlay
                muted
                loop
                playsInline
                className="
                  max-w-[95vw]
                  max-h-[85vh]
                "
              />
            )}

            <p
              className="
                text-center
                text-white/70
                mt-4
                lowercase
                tracking-wide
              "
            >
              {selected.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}