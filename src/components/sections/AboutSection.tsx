import Image from 'next/image';

export async function AboutSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/drawings/001-2025-11-16.jpg"
        alt="Background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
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
          KKKKKKKKKK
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
          mmmmmmmmmmmm mmmmmmmmmmmmm
        </p>
      </div>
    </section>
  );
}