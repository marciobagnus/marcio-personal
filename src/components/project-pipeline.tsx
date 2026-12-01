"use client";

import type { Project } from "@/content/projects";
import { useLanguage } from "./language-provider";

export function ProjectPipeline({
  kind,
}: {
  kind: NonNullable<Project["pipeline"]>;
}) {
  const { copy } = useLanguage();
  const pipeline = copy.pipelines[kind];
  return (
    <figure className="processing-pipeline">
      <figcaption>
        <strong>{pipeline.title}</strong>
        <p>{pipeline.caption}</p>
      </figcaption>
      <ol role="list" aria-label={pipeline.title}>
        {pipeline.steps.map((step, index) => (
          <li key={step.title}>
            <span className="pipeline-step" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
