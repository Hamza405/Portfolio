import Head from "next/head";
import { FC } from "react";

const siteName = "Hamza Al Sheikh | Senior Full-Stack Mobile Engineer";
const siteUrl = "https://hamzaalsheikh.vercel.app";
const description =
  "Welcome to Hamza Al Sheikh's Portfolio - Discover my journey as a Senior Full-Stack Mobile Engineer, my skills, projects, and more.";
const keywords =
  "Hamza Al Sheikh, Hamza Alsheikh, Hamza Al-Sheikh, Full Stack Developer, Front End Developer, Web Development, Mobile Development, Front End Development, Software Engineer";

const Seo: FC = () => {
  return (
    <Head>
      <title>{siteName}</title>
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="robots" content="follow, index" />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:description" content={description} />
      <meta property="og:title" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:image" content={`${siteUrl}/assets/og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:image" content={`${siteUrl}/assets/og.png`} />
      <link rel="canonical" href={siteUrl} />
      <link rel="shortcut icon" href="/favicon.ico" />
      <meta property="og:url" content={siteUrl} />
    </Head>
  );
};

export default Seo;
