import React from "react"
import { useIntl } from "gatsby-plugin-intl"
import Layout from "../components/layout"
import SEO from "../components/seo"
import "../components/PopularCourses.css"

export default function ReExaminationPage() {
  const intl = useIntl()
  const es = intl.locale === "es"
  const title = es ? "Curso de Re-Examen en Richmond, VA \u2014 Clase del Manual del Conductor (3X Fail)" : "Re-Examination Course in Richmond, VA \u2014 3X Fail Driver's Manual Class"
  const options = es ? [
    ["Clase entre semana", "$175", "Inglés o español", "Lunes a viernes, 9 a. m.–5 p. m.", "Reservar clase entre semana", "Zuhra"],
    ["Clase de fin de semana", "$250", "Español", "Sábado o domingo, desde las 10 a. m.", "Reservar clase de fin de semana", "Ileana"],
  ] : [
    ["Weekday class", "$175", "English or Spanish", "Monday–Friday, 9 a.m.–5 p.m.", "Book weekday class", "Zuhra"],
    ["Weekend class", "$250", "Spanish", "Saturday or Sunday, starting at 10 a.m.", "Book weekend class", "Ileana"],
  ]
  const bookingLinks = {
    Zuhra: "https://abigailsdrivingschoolonline.setmore.com/services/16ca08e8-654e-48d2-8d00-71baa3d5bb15",
    Ileana: "https://abigailsdrivingschoolonline.setmore.com/services/bbe15b9f-3d47-4689-ad85-29f7b2d0fce1",
  }
  return <Layout>
    <SEO lang={intl.locale} title={title} description={es ? "Clases presenciales de mejora del conductor y reexamen en Richmond. Compare opciones entre semana y los fines de semana." : "In-person Driver Improvement and Re-Examination classes in Richmond. Compare weekday and weekend class options."} />
    <section className="popular-courses" aria-labelledby="re-examination-title">
      <p className="popular-courses-kicker">RICHMOND, VA</p>
      <h1 id="re-examination-title">{title}</h1>
      <p className="popular-courses-intro">{es ? "Elija mejora del conductor o reexamen según sus necesidades." : "Choose Driver Improvement or Re-Examination based on your needs."}</p>
      <h2>{es ? "Mejora del conductor presencial" : "In-Person Driver Improvement"}</h2>
      <p className="popular-courses-intro">{es ? "Curso de 8 horas de mejora del conductor. Comuníquese con nosotros para confirmar fechas, precio, idioma y el curso indicado en su aviso del DMV o tribunal." : "Eight-hour Driver Improvement course. Contact us to confirm available dates, tuition, language and the course required by your DMV or court notice."}</p>
      <a className="popular-course-enroll" href="tel:+18042563147">{es ? "CONSULTAR CLASES PRESENCIALES" : "ASK ABOUT IN-PERSON CLASSES"}</a>
      <h2 style={{ marginTop: "40px" }}>{es ? "Reexamen presencial" : "In-Person Re-Examination"}</h2>
      <p className="popular-courses-intro">{es ? "¿Reprobó el examen de conocimientos del DMV de Virginia tres veces? Compare estas opciones del curso de 8 horas del Manual del Conductor y elija la que se adapte a su horario." : "Failed the Virginia DMV knowledge exam three times? Compare these eight-hour Driver’s Manual course options and choose what fits your schedule."}</p>
      <div className="popular-courses-grid">
        {options.map(([name, price, language, schedule, action, instructor]) => <article className="popular-course-card" key={instructor}>
          <p className="popular-course-price">{price}</p>
          <h2 style={{ fontSize: "1.5rem" }}>{name}</h2>
          <p><strong>{language}</strong><br />{schedule}</p>
          <a className="popular-course-enroll" href={instructor === "online" ? "https://online.abigailsdrivingschool.com/enroll/driver-manual" : bookingLinks[instructor]}>{action}</a>
        </article>)}
      </div>
      <h2 style={{ marginTop: "40px" }}>{es ? "Clases por cita" : "Classes by appointment"}</h2>
      <p className="popular-courses-intro">{es ? "El instructor enseña en 6802 Paragon Pl, Suite 410, Richmond, VA 23230. Elija su opción de clase y reserve una fecha disponible en Setmore. Comuníquese con nosotros si necesita ayuda con los requisitos o el pago." : "The instructor teaches at 6802 Paragon Pl, Suite 410, Richmond, VA 23230. Choose your class option and book an available date in Setmore. Contact us if you need help with eligibility or payment."}</p>
      <p className="popular-courses-intro">{es ? "¿Menor de 21 años? Antes de tomar este curso, debe mostrar prueba de que ya terminó la parte teórica de la educación vial. Si nunca completó la educación vial teórica, no es elegible para el curso de 8 horas del Manual del Conductor. Si tiene 21 años o más, ese requisito no aplica para usted. El curso debe completarse después del tercer intento fallido. Este curso es para el examen de conocimientos." : "Under 21? Before you can take this course, you have to show proof that you already finished the classroom part of driver education. If you never completed classroom driver ed, you are not eligible for the 8-hour Driver's Manual course. If you are 21 or older, that requirement does not apply to you. The course must be completed after your third failed attempt. This course is for the knowledge exam."} <a href="https://www.dmv.virginia.gov/licenses-ids/training/three-exam-failures">{es ? "Ver requisitos del DMV" : "See DMV requirements"}</a></p>
      <div className="popular-courses-footer">
        <a href="tel:+18042563147">{es ? "Llamar: 804-256-3147 (opción 2)" : "Call: 804-256-3147 (press 1)"}</a>
<a href="sms:+18048237730">Text in English: 804-823-7730</a>
        <a href="sms:+17036378250">Texto en español: 703-637-8250</a>
      </div>
    </section>
  </Layout>
}
