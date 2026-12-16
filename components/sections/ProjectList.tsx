import ExternalLink from "@/components/ui/ExternalLink";
import Reveal from "@/components/ui/Reveal";
import type { projects } from "@/lib/data";

type Props = {
  items: typeof projects;
};

export default function ProjectList({ items }: Props) {
  return (
    <ul className="space-y-4">
      {items.map((project) => (
        <Reveal as="li" key={project.slug}>
          <p>
            {project.href ? (
              <ExternalLink href={project.href} className="italic">
                {project.title}
              </ExternalLink>
            ) : (
              <span className="italic">{project.title}</span>
            )}
            <span className="ml-3">{project.description}</span>
          </p>

          <div className="mt-1.5 text-sm text-(--sd)">
            {project.tech.join(" · ")}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
