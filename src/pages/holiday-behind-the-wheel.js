import React from "react"
import { useIntl } from "gatsby-plugin-intl"
import Layout from "../components/layout"
import SEO from "../components/seo"
import "./holiday-behind-the-wheel.css"

const APPLICATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeRHbtyf-rGsrELoHaLV27Mb1c7vl2U1vsa1FHka-EU0wuoRg/viewform"

export default function HolidayBehindTheWheel() {
  const intl = useIntl()
  const es = intl.locale === "es"
  const title = es
    ? "Manejo práctico de vacaciones — Oferta terminada"
    : "Holiday-Break Behind-the-Wheel — Offer Ended"
  const description = es
    ? "La oferta de manejo práctico de las vacaciones de invierno terminó. El entrenamiento práctico continúa todo el año — solicite por medio de la solicitud regular."
    : "Our winter-break behind-the-wheel offer has ended. Behind-the-wheel training continues year-round — apply through the regular program application."
  return (
    <Layout>
      <SEO lang={intl.locale} title={title} description={description} />
      <article className="holiday-btw-page" aria-labelledby="holiday-btw-title">
        <header className="holiday-btw-heading">
          <p className="holiday-btw-eyebrow">RICHMOND, VA</p>
          <h1 id="holiday-btw-title">
            {es
              ? "La oferta de vacaciones de invierno terminó"
              : "The winter-break offer has ended"}
          </h1>
          <p className="holiday-btw-intro">
            {es
              ? "Gracias a todos los que solicitaron. La oferta especial de manejo práctico por las vacaciones está cerrada, pero el entrenamiento práctico continúa todo el año a la tarifa regular. Los programas de varias sesiones comienzan con la solicitud regular — reviso y confirmo a cada estudiante personalmente. Las lecciones individuales de una hora se pueden reservar al instante en Setmore."
              : "Thank you to everyone who applied. The holiday-break behind-the-wheel special is closed, but behind-the-wheel training continues year-round at the regular rate. Multi-session programs start with the regular application — I review and confirm every student personally. Single one-hour lessons can be booked instantly in Setmore."}
          </p>
          <p>
            <a
              className="holiday-btw-card-link"
              href={APPLICATION_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {es ? "Solicitar manejo práctico" : "Apply for behind-the-wheel"}
            </a>
          </p>
          <p>
            <a href="tel:+18042563147">
              {es ? "Llamar: 804-256-3147" : "Call: 804-256-3147"}
            </a>
          </p>
        </header>
      </article>
    </Layout>
  )
}
