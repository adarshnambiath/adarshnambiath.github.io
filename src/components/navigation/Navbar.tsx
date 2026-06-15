'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';

interface NavbarProps {
  animated?: boolean;
}

export function Navbar({ animated = false }: NavbarProps) {
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // If animated=true, only show after scrolling past a threshold
  const navOpacity = useTransform(scrollY, [150, 300], [0, 1]);

  const opacityValue = animated ? navOpacity : 1;

  const isDaily = pathname === '/daily';
  const isWork = pathname === '/work';

  return (
    <motion.nav
  style={{ opacity: opacityValue }}
  className="
    fixed
    top-4
    left-0
    right-0
    z-50
    flex
    justify-center
    pointer-events-none
  "
>
  <div
    className="
      pointer-events-auto
      w-[min(700px,calc(100vw-2rem))]
      px-8
      h-14
      flex
      items-center
      justify-between

      rounded-3xl

      bg-black/40
      backdrop-blur-xl

      border
      border-white/10

      shadow-[0_8px_32px_rgba(0,0,0,0.35)]
    "
  >
    <Link
      href="/daily"
      className={`hover:text-white hover:underline text-sm font-medium ${
        isDaily ? 'text-white' : 'text-white/60'
      }`}
    >
      daily
    </Link>

    <Link
      href="/"
      className="
        text-white
        font-medium
        tracking-wide

        hover:underline
      "
    >
      ADARSH NAMBIATH
    </Link>

    <Link
      href="/work"
      className={`hover:text-white hover:underline transition-colors text-sm font-medium ${
        isWork ? 'text-white' : 'text-white/60'
      }`}
    >
      work
    </Link>
  </div>
</motion.nav>
  );
}