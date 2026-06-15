'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';

export function AboutSection() {
  const { scrollY } = useScroll();

  // Parallax image
  const imageY = useTransform(
    scrollY,
    [0, 800],
    [0, 200]
  );

  // Hero content fades
  const opacity = useTransform(
    scrollY,
    [0, 300],
    [1, 0]
  );

  const scale = useTransform(
    scrollY,
    [0, 300],
    [1, 0.8]
  );

  return (
    <section
        className="
          relative
          h-screen
          w-full
          overflow-hidden
        "
      >
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-0"
        >
          <Image
            src="/drawings/001-2025-11-16.jpg"
            alt="Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            quality={75}
          />
        </motion.div>

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-black/20
            via-black/40
            to-black/60
          "
        />

        <motion.div
          style={{
            opacity,
            scale,
          }}
          className="
            absolute
            inset-0
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-6
          "
        >
          <h1
            className="
              text-white
              text-5xl
              md:text-7xl
              lg:text-8xl
              font-medium
              tracking-[-0.04em]
            "
          >
            ADARSH NAMBIATH
          </h1>

          <p
            className="
              mt-6
              text-lg
              md:text-xl
              text-white/70
              font-light
              tracking-wide
            "
          >
            trying to make something every day
          </p>
          <div
  className="
    mt-10
    flex
    gap-8
    text-lg
    md:text-xl
    text-white/90
  "
>
  <Link
    href="/daily"
    className="
      hover:text-white
      transition-colors
      border-b
      border-transparent
      hover:border-white
    "
  >
    Daily
  </Link>

  <Link
    href="/work"
    className="
      hover:text-white
      transition-colors
      border-b
      border-transparent
      hover:border-white
    "
  >
    Work
  </Link>
</div>
        </motion.div>
      </section>
  );
}