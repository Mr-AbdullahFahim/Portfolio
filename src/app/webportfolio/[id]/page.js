import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "../../components/Icon";
import StoryBlocks from "../../components/projects/StoryBlocks";
import { projects } from "@/data/site";
import { projectStories } from "@/data/projectStories";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const i = projects.findIndex((p) => p.id === id);
  if (i < 0) return notFound();
  const p = projects[i];
  const story = projectStories[p.id] || [];
  const prev = projects[i - 1];
  const next = projects[i + 1];

  return (
    <article className="mx-auto max-w-[46rem] px-6 pb-8 pt-24">
      <Link href="/webportfolio" data-cursor="Back" className="group inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink">
        <Icon name="arrowLeft" className="text-xs transition-transform duration-300 group-hover:-translate-x-1" />
        Projects
      </Link>

      <header className="mt-8">
        <p className="text-sm text-saffron">{p.category}</p>
        <h1 className="text-balance head mt-2 text-[clamp(1.9rem,5.5vw,2.5rem)] leading-[1.1]">{p.title}</h1>
        <p className="text-pretty mt-5 max-w-[60ch] text-lg leading-relaxed text-ink/80">{p.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <p className="text-mute">{p.tech.join(", ")}</p>
          {p.link ? (
            <Link href={p.link} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="group inline-flex items-center gap-1.5 text-saffron">
              <span className="link-draw">Visit project</span>
              <Icon name="external" className="text-[10px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-mute">
              <Icon name="flask" className="text-xs" />
              Ongoing research
            </span>
          )}
        </div>
      </header>

      {story.length > 0 && (
        <div className="mt-12 border-t border-line/10 pt-10">
          <StoryBlocks blocks={story} />
        </div>
      )}

      <nav aria-label="More projects" className="mt-16 grid gap-6 border-t border-line/10 pt-8 text-sm sm:grid-cols-2">
        {[{ q: prev, dir: "Previous" }, { q: next, dir: "Next" }].map(({ q, dir }) =>
          q ? (
            <Link key={dir} href={`/webportfolio/${q.id}`} data-cursor="Open" className={`group ${dir === "Next" ? "sm:text-right" : ""}`}>
              <p className="text-mute">{dir}</p>
              <p className="mt-1 text-base text-ink transition-colors group-hover:text-saffron">{q.title}</p>
            </Link>
          ) : (
            <div key={dir} />
          )
        )}
      </nav>
    </article>
  );
}
