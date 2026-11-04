"use client";

import Image, { type StaticImageData } from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface PortfolioItem {
  title: string;
  caption: string;
  image: StaticImageData;
}

interface Props {
  items: readonly PortfolioItem[];
}

export function PortfolioGallery({ items }: Props) {
  return (
    <>
      <PrintPortfolio items={items} />
      <ScreenPortfolio items={items} />
    </>
  );
}

// Print: one slide per page at original resolution. Eager-loaded because
// lazy images inside a display:none block never load before printing.
function PrintPortfolio({ items }: Props) {
  return (
    <div className="hidden print:block">
      {items.map((item, index) => (
        <figure
          key={item.image.src}
          className={`break-inside-avoid ${index > 0 ? "print-force-new-page" : ""}`}
        >
          <Image
            src={item.image}
            alt={`${item.title}: ${item.caption}`}
            unoptimized
            loading="eager"
            fetchPriority="low"
            className="mx-auto h-auto max-h-[85vh] w-auto max-w-full"
          />
          <figcaption className="mt-2 text-center font-mono text-[10px] text-muted-foreground">
            {item.title}: {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function ScreenPortfolio({ items }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 print:hidden md:grid-cols-3">
      {items.map((item) => (
        <Dialog key={item.image.src}>
          <DialogTrigger asChild>
            <button
              type="button"
              className="group flex flex-col gap-1.5 text-left focus:outline-none"
            >
              <span className="block overflow-hidden rounded-md border border-muted transition group-hover:border-muted-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring">
                <Image
                  src={item.image}
                  alt={`${item.title}: ${item.caption}`}
                  sizes="(min-width: 768px) 220px, 45vw"
                  placeholder="blur"
                  className="h-auto w-full"
                />
              </span>
              <span className="text-sm font-semibold leading-tight">
                {item.title}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {item.caption}
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-h-[95vh] max-w-[min(90vw,720px)] overflow-y-auto p-2">
            <DialogTitle className="sr-only">{item.title}</DialogTitle>
            <Image
              src={item.image}
              alt={`${item.title}: ${item.caption}`}
              sizes="(min-width: 768px) 720px, 90vw"
              className="h-auto w-full rounded"
            />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
