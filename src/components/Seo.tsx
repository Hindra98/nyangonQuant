import { SITE } from "../lib/site";

/** React 19 déplace automatiquement ces balises dans <head>. */
export function Seo({ title, description, path }: { title: string; description: string; path: string }) {
  const url = SITE.url.replace(/\/$/, "") + path;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </>
  );
}
