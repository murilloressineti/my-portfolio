import { galleryColumns } from "@/constants/gallery-items";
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
        <div className="grid grid-cols-2 items-start gap-3.5 editorial-mobile:grid-cols-[1.02fr_1fr_1.02fr] editorial-mobile:gap-5">
          {galleryColumns.map((column) => (
            <div
              key={column[0].title}
              className="grid gap-5 max-editorial-mobile:last:col-span-full max-editorial-mobile:last:grid-cols-2 max-editorial-mobile:last:gap-3.5"
            >
              {column.map(({ image, title, description, alt, crop }) => (
                <figure key={title} {...revealOnScroll("photo")}>
                  <img
                    src={image}
                    {...imageMetadata[image]}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 760px) calc((100vw - 54px) / 2), (max-width: 1279px) 30vw, 384px"
                    className={`w-full rounded bg-warm object-cover ${crop}`}
                  />
                  <figcaption className="pt-3 text-xs leading-copy text-muted editorial-mobile:text-sm">
                    <strong className="mb-0.75 block text-[15px] text-ink editorial-mobile:text-[17px]">
                      {title}
                    </strong>
                    {description}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
