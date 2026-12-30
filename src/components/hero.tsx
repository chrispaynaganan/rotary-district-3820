import Image from "next/image";
import type { ReactNode } from "react";

export function HeroPhoto({ src, position = "object-center", floor = "hero-floor" }: { src: string; position?: string; floor?: string }) {
  return (
    <>
      <div className="photo-fade absolute inset-x-0 top-0 -z-10 h-108 md:h-135 lg:h-full short:h-60">
        <Image src={src} alt="" fill preload fetchPriority="high" sizes="100vw" className={`object-cover ${position}`} />
      </div>
      <div className={`${floor} absolute inset-0 -z-10 hidden lg:block`} />
    </>
  );
}

/** Blue line, italic gold line, photo fading into white. Used by every inner page. */
export function Hero({ title, accent, intro, photo, position, children }: { title: string; accent: string; intro: string; photo: string; position?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate -mt-27 overflow-hidden lg:-mt-30">
      <HeroPhoto src={photo} position={position} />
      <div className="mx-auto flex w-full max-w-378 flex-col items-start gap-6 px-5 pt-82 pb-7 md:gap-7 md:px-10 md:pt-97 md:pb-12 lg:min-h-175 lg:justify-end lg:gap-8 xl:px-15 lg:pt-44 lg:pb-14 short:pt-36">
        <h1 className="font-sans text-title font-semibold text-royal lg:max-w-195">
          {title}{" "}
          <span className="title-accent block text-gold">{accent}</span>
        </h1>
        <p className="max-w-155 leading-normal">{intro}</p>
        {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </section>
  );
}
