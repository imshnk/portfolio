import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description }) {
  const baseTitle = "Shashank Singh | Graphic Designer";
  const fullTitle = title ? `${title} — ${baseTitle}` : baseTitle;
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "Portfolio of Shashank Singh, a multidisciplinary graphic designer specializing in brand identity, print design, and illustration."} />
    </Helmet>
  );
}
