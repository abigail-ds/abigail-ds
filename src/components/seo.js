/**
 * Shared metadata, language annotations, and structured business data.
 */

import React from "react"
import PropTypes from "prop-types"
import Helmet from "react-helmet"
import { useStaticQuery, graphql } from "gatsby"
import { useLocation } from "@reach/router"

const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  "@id": "https://abigailsdrivingschool.com/#driving-school",
  name: "Abigail's Driving School",
  alternateName: "Abigails Driving School",
  url: "https://abigailsdrivingschool.com/en/",
  description:
    "Virginia DMV-licensed driving school serving Richmond, Henrico, and Chesterfield with English and Spanish support.",
  telephone: "+1-804-256-3147",
  email: "abigailsinstructor@gmail.com",
  foundingDate: "2012",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6802 Paragon Pl, Suite 410",
    addressLocality: "Richmond",
    addressRegion: "VA",
    postalCode: "23230",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Richmond, Virginia" },
    { "@type": "AdministrativeArea", name: "Henrico County, Virginia" },
    {
      "@type": "AdministrativeArea",
      name: "Chesterfield County, Virginia",
    },
  ],
    openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Monday"],
      opens: "06:00",
      closes: "09:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Monday"],
      opens: "16:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Tuesday"],
      opens: "06:00",
      closes: "09:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Tuesday"],
      opens: "10:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Tuesday"],
      opens: "19:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Friday"],
      opens: "06:00",
      closes: "09:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Friday"],
      opens: "10:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Friday"],
      opens: "18:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Saturday",
        "https://schema.org/Sunday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-804-256-3147",
      contactType: "customer service",
      availableLanguage: ["English", "Spanish"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+1-703-637-8250",
      contactType: "customer service",
      availableLanguage: "Spanish",
    },
  ],
  sameAs: ["https://www.facebook.com/AbigailsDrivingSchool/"],
}

function SEO({ description, lang, meta, noindex, title }) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            siteUrl
          }
        }
      }
    `
  )
  const { pathname } = useLocation()
  const metaDescription = description || site.siteMetadata.description
  const fullTitle = title
    .toLowerCase()
    .includes(site.siteMetadata.title.toLowerCase())
    ? title
    : `${title} | ${site.siteMetadata.title}`
  const normalizedPath = pathname.endsWith("/") ? pathname : pathname + "/"
  const canonicalUrl = site.siteMetadata.siteUrl + normalizedPath
  const localeIndependentPath = normalizedPath.replace(
    /^\/(en|es)(?=\/|$)/,
    ""
  )
  const localizePath = locale =>
    site.siteMetadata.siteUrl + "/" + locale + localeIndependentPath

  return (
    <Helmet
      htmlAttributes={{ lang }}
      title={fullTitle}
      meta={[
        { name: "description", content: metaDescription },
        { property: "og:title", content: fullTitle },
        { property: "og:site_name", content: site.siteMetadata.title },
        { property: "og:description", content: metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        {
          property: "og:image",
          content: "https://abigailsdrivingschool.com/icons/icon-512x512.png",
        },
        {
          property: "og:locale",
          content: lang === "es" ? "es_US" : "en_US",
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: fullTitle },
        { name: "twitter:description", content: metaDescription },
        {
          name: "twitter:image",
          content: "https://abigailsdrivingschool.com/icons/icon-512x512.png",
        },
      ]
        .concat(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : [])
        .concat(meta)}
    >
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en" href={localizePath("en")} />
      <link rel="alternate" hrefLang="es" href={localizePath("es")} />
      <link rel="alternate" hrefLang="x-default" href={localizePath("en")} />
      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify({
            ...businessStructuredData,
            url:
              lang === "es"
                ? "https://abigailsdrivingschool.com/es/"
                : "https://abigailsdrivingschool.com/en/",
          })}
        </script>
      )}
    </Helmet>
  )
}

SEO.defaultProps = {
  lang: "en",
  meta: [],
  description: "",
  noindex: false,
}

SEO.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  noindex: PropTypes.bool,
  title: PropTypes.string.isRequired,
}

export default SEO
