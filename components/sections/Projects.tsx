import Link from "next/link";
import ExternalLink from "@/components/ui/ExternalLink";
import ProjectList from "@/components/sections/ProjectList";
import { links, projects } from "@/lib/data";

const featured = projects.slice(0, 5);

export default function Projects() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1>Projects</h1>
        <p>
          Selected works — more on{" "}
          <ExternalLink href={links.github}>Github ↗</ExternalLink> and{" "}
          <Link href="/projects" className="link-text">
            All projects →
          </Link>
        </p>
      </div>
      <ProjectList items={featured} />
    </section>
  );
}
