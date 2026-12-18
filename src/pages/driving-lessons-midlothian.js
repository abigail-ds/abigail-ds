import React from "react"
import { injectIntl, Link } from "gatsby-plugin-intl"
import Layout from "../components/layout"
import SEO from "../components/seo"
import "./driving-lessons-midlothian.css"

const BOOKING_URL = "https://abigailsdrivingschoolonline.setmore.com/mohamed"
const APPLICATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeRHbtyf-rGsrELoHaLV27Mb1c7vl2U1vsa1FHka-EU0wuoRg/viewform"

const SUMMARY_KEYS = [1, 2, 3, 4]
const WHO_KEYS = [1, 2, 3]
const STEP_KEYS = [1, 2, 3]
const PRICING_KEYS = [1, 2, 3, 4, 5, 6]

const MidlothianLessons = ({ intl }) => {
  const t = key => intl.formatMessage({ id: `midlothian_page.${key}` })

  return (
    <Layout>
      <SEO lang={intl.locale} title={t("seo_title")} description={t("seo_description")} />
      <article className="ml-page" aria-labelledby="ml-title">
        <header className="ml-heading">
          <p className="ml-eyebrow">{t("eyebrow")}</p>
          <h1 id="ml-title">{t("title")}</h1>
          <p className="ml-intro">{t("intro")}</p>
        </header>

        <aside className="ml-summary" aria-labelledby="ml-summary-title">
          <h2 id="ml-summary-title">{t("summary_title")}</h2>
          <ul>
            {SUMMARY_KEYS.map(n => (
              <li key={n}>{t(`summary_${n}`)}</li>
            ))}
          </ul>
        </aside>

        <section className="ml-section" aria-labelledby="ml-who-title">
          <h2 id="ml-who-title">{t("who_title")}</h2>
          <div className="ml-cards">
            {WHO_KEYS.map(n => (
              <div className="ml-card" key={n}>
                <h3>{t(`who_${n}_title`)}</h3>
                <p>{t(`who_${n}_text`)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ml-section" aria-labelledby="ml-how-title">
          <h2 id="ml-how-title">{t("how_title")}</h2>
          <p>{t("how_intro")}</p>
          <ol className="ml-steps">
            {STEP_KEYS.map(n => (
              <li key={n}>{t(`how_${n}`)}</li>
            ))}
          </ol>
        </section>

        <section className="ml-section" aria-labelledby="ml-pricing-title">
          <h2 id="ml-pricing-title">{t("pricing_title")}</h2>
          <ul className="ml-program-list">
            {PRICING_KEYS.map(n => (
              <li key={n}>{t(`pricing_${n}`)}</li>
            ))}
          </ul>
        </section>

        <section className="ml-section" aria-labelledby="ml-practice-title">
          <h2 id="ml-practice-title">{t("practice_title")}</h2>
          <p>{t("practice_text")}</p>
          <p>
            <Link to="/45-hour-practice-partner">{t("practice_link")}</Link>
          </p>
        </section>

        <section className="ml-section" aria-labelledby="ml-law-title">
          <h2 id="ml-law-title">{t("law_title")}</h2>
          <p>{t("law_text")}</p>
          <p>
            <Link to="/virginia-driver-license-18-20">{t("law_link")}</Link>
          </p>
        </section>

        <aside className="ml-cta" aria-labelledby="ml-cta-title">
          <h2 id="ml-cta-title">{t("cta_title")}</h2>
          <p>{t("cta_text")}</p>
          <a
            className="ml-cta-button"
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("cta_button")}
          </a>
          <p className="ml-cta-secondary">
            <a href={APPLICATION_URL} target="_blank" rel="noopener noreferrer">
              {t("cta_apply")}
            </a>
          </p>
          <p className="ml-cta-secondary">
            <a href="tel:+18042563147">{t("cta_phone")}</a>
          </p>
        </aside>

        <p className="ml-licensed">{t("licensed")}</p>
      </article>
    </Layout>
  )
}

export default injectIntl(MidlothianLessons)
