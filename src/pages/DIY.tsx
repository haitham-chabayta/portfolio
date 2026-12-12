import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-feather";

export type DIYProject = {
  id: number;
  title: string;
  images: string[];
};

export type DIYProps = {
  projects: DIYProject[];
};

const DIYCard = ({
  project,
  aspectClass,
}: {
  project: DIYProject;
  aspectClass: string;
}) => {
  const [index, setIndex] = useState(0);
  const count = project.images.length;

  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <article className="flex flex-col">
      {/* Frame: gold gradient border + drop shadow, glows on hover */}
      <div className="rounded-lg p-[3px] bg-[linear-gradient(135deg,rgba(var(--primary-rgb),1)_0%,rgba(var(--primary-rgb),0.2)_50%,rgba(var(--primary-rgb),1)_100%)] shadow-[0px_8px_5px_0px_rgba(0,0,0,0.75)] transition-shadow duration-300 hover:shadow-[0px_0px_20px_3px_rgba(var(--primary-rgb),0.45),0px_8px_5px_0px_rgba(0,0,0,0.75)]">
      <div className={`group relative ${aspectClass} overflow-hidden rounded-md bg-black/60`}>
        {project.images.map((src, i) => (
          <img
            key={src + i}
            src={src}
            alt={`${project.title} — image ${i + 1}`}
            loading="lazy"
            className={
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 " +
              (i === index ? "opacity-100" : "opacity-0")
            }
          />
        ))}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-300 hover:bg-primary cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-300 hover:bg-primary cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={
                    "h-2 rounded-full transition-all duration-300 cursor-pointer " +
                    (i === index ? "w-6 bg-primary" : "w-2 bg-white/60")
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
      </div>

      <h2 className="mt-3 text-center text-lg font-bold text-white text-shadow-[0px_1px_5px_rgb(0,0,0)]">
        {project.title}
      </h2>
    </article>
  );
};

const DIY = ({ projects }: DIYProps) => {
  return (
    // On large screens: always 3 columns, each card sized so both rows
    // (4:5 row + 5:4 row = 2.05 × card width tall, plus titles, gap, navbar
    // and page padding + frames ≈ 285px) fit in the viewport without scrolling.
    // Phones: 1 column; tablets / landscape phones: 2 columns.
    <section className="mx-auto max-w-[1452px] grid justify-center gap-x-6 lg:gap-x-24 gap-y-8 grid-cols-[min(420px,100%)] sm:grid-cols-[repeat(2,min(420px,calc((100%_-_24px)/2)))] lg:grid-cols-[repeat(3,min(420px,calc((100dvh_-_285px)/2.05),calc((100%_-_192px)/3)))]">
      {projects.map((project, i) => (
        <DIYCard
          key={project.id}
          project={project}
          // First row (first 3 cards) is portrait 4:5, the rest landscape 5:4.
          aspectClass={i < 3 ? "aspect-[4/5]" : "aspect-[5/4]"}
        />
      ))}
    </section>
  );
};

export default DIY;
