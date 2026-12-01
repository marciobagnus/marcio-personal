import type { Dictionary } from "../content/i18n/types";

// The existing ES/EN preference shares URLs. Spanish remains the static SEO
// source; these values also keep browser metadata aligned with the selected copy.
export function getLocalizedMetadata(pathname: string, copy: Dictionary) {
  if (pathname === "/")
    return { title: copy.seo.title, description: copy.seo.description };
  if (pathname === "/privacidad")
    return {
      title: copy.seo.privacyTitle,
      description: copy.seo.privacyDescription,
    };
  const slug = pathname.startsWith("/proyectos/")
    ? pathname.slice("/proyectos/".length)
    : "";
  if (Object.hasOwn(copy.projects, slug)) {
    const project = copy.projects[slug as keyof Dictionary["projects"]];
    return {
      title: `${project.title} · Marcio Bagnus`,
      description: project.summary,
    };
  }
  return {
    title: copy.seo.notFoundTitle,
    description: copy.seo.notFoundDescription,
  };
}
