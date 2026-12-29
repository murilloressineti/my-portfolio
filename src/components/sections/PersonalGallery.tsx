import { galleryItems } from "@/constants/gallery-items";
import { imageMetadata } from "@/constants/image-metadata";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section, SectionHeading } from "@/components/layout";

export default function PersonalGallery() {
  return (
    <Section variant="light">
      <Container>
        <SectionHeading
          title={
            <>
              Fora do <em className="text-editorial">código.</em>
            </>
          }
          description="A tecnologia faz parte da minha vida, mas não define tudo o que sou. Fora do trabalho, encontro inspiração na música, nos esportes, nos games e nos momentos que compartilho com as pessoas importantes para mim."
          align="left"
          maxWidth="full"
          size="editorial"
          className="mb-7 editorial-mobile:mb-11"
        />
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 editorial-mobile:gap-x-5 editorial-mobile:gap-y-8 editorial-desktop:grid-cols-3">
          {galleryItems.map(({ image, title, description, alt, position }) => (
            <figure
              key={title}
              {...revealOnScroll("gallery")}
              className="min-w-0 max-editorial-desktop:even:[--offset:var(--beat)] editorial-desktop:[&:nth-child(3n+2)]:[--offset:var(--beat)] editorial-desktop:[&:nth-child(3n)]:[--offset:calc(2*var(--beat))]"
            >
              <div className="group aspect-4/5 overflow-hidden rounded">
                <img
                  src={image}
                  {...imageMetadata[image]}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1280px) 382px, (min-width: 1021px) calc((100vw - 136px) / 3), (min-width: 761px) calc((100vw - 84px) / 2), calc((100vw - 54px) / 2)"
                  className={`h-full w-full object-cover ${position} motion-safe:transition-transform motion-safe:duration-450 motion-safe:ease-[var(--ease-editorial)] motion-safe:pointer-fine:group-hover:scale-103`}
                />
              </div>
              <figcaption className="pt-3 text-xs leading-copy text-muted editorial-mobile:text-sm">
                <strong className="mb-0.75 block text-[15px] text-ink editorial-mobile:text-[17px]">
                  {title}
                </strong>
                {description}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
