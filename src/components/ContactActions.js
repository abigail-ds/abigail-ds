import React from "react"
import { useIntl } from "gatsby-plugin-intl"

import "./ContactActions.css"

const enrollmentUrl =
  "https://online.abigailsdrivingschool.com/?utm_source=abigailsdrivingschool.com&utm_medium=website&utm_campaign=richmond_driving_school"

const trackAction = action => {
  if (typeof window === "undefined") return
  const parameters = { contact_action: action }
  if (typeof window.gtag === "function") {
    window.gtag("event", "contact_action", parameters)
  } else if (window.dataLayer) {
    window.dataLayer.push({ event: "contact_action", ...parameters })
  }
}

const ContactActions = () => {
  const intl = useIntl()
  const spanish = intl.locale === "es"
  const phone = spanish ? "+17036378250" : "+18048237730"
  const labels = spanish
    ? { call: "Llamar", text: "Mensaje", enroll: "Inscribirse" }
    : { call: "Call", text: "Text", enroll: "Enroll" }

  return (
    <nav className="mobile-contact-actions" aria-label="Contact and enrollment">
      <a href="tel:+18042563147" onClick={() => trackAction("call")}>
        <span aria-hidden="true">☎</span>
        {labels.call}
      </a>
      <a href="sms:+18048237730" onClick={() => trackAction("text")}>
        <span aria-hidden="true">✉</span>
        Text EN
      </a>
      <a href="sms:+17036378250" onClick={() => trackAction("text_es")}><span aria-hidden="true">✉</span>Texto ES</a>
      <a
        href={enrollmentUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackAction("enroll")}
      >
        <span aria-hidden="true">✓</span>
        {labels.enroll}
      </a>
    </nav>
  )
}

export default ContactActions

