import React from "react"
import { injectIntl } from "gatsby-plugin-intl"
import { useStaticQuery, graphql } from "gatsby"

import Layout from "../components/layout"
import SEO from "../components/seo"
import CardRender from "../components/CardRender"
import CourseInfo from "../components/CourseInfo"

const DriversImprovement = ({ intl }) => {
  const seo =
    intl.locale === "es"
      ? {
          title: "Curso de Mejora del Conductor en Richmond, VA | Clínica de 8 horas",
          description:
            "Clínica en línea de mejora del conductor de 8 horas en Richmond, VA, por $98.33 en total, para requisitos de la corte o el DMV, puntos de manejo seguro o seguro. Licensed by DMV.",
        }
      : {
          title: "Driver Improvement Clinic in Richmond, VA — 8-Hour Course",
          description:
            "Online 8-hour Virginia Driver Improvement Clinic from a Richmond school — $98.33 total. Court, DMV, safe-driving points, or insurance. Licensed by DMV.",
        }
  const data = useStaticQuery(graphql`
    query {
      driversImp: markdownRemark(
        fileAbsolutePath: { regex: "/drivers-improvement/" }
      ) {
        frontmatter {
          title
          string
        }
        id
        html
      }
      driversImpEs: markdownRemark(
        fileAbsolutePath: { regex: "/mejora-de-conductores/" }
      ) {
        frontmatter {
          title
          string
        }
        id
        html
      }
    }
  `)
  return (
    <Layout>
      <SEO
        lang={intl.locale}
        title={seo.title}
        description={seo.description}
      />
      <CardRender
        pagetitle={
          intl.locale === "es"
            ? "Clínica de mejora del conductor de Virginia — en línea"
            : "Virginia Driver Improvement Clinic — Online"
        }
        message={
          intl.locale === "es"
            ? "Curso en línea de 8 horas por $98.33 en total, con ayuda real en español desde Richmond."
            : "8-hour online course, $98.33 total, with real English and Spanish help from Richmond."
        }
      />
      <CourseInfo
        style={{ marginBottom: "50px" }}
        message={
          intl.locale === "es" ? data.driversImpEs.html : data.driversImp.html
        }
        title={
          intl.locale === "es"
            ? data.driversImpEs.frontmatter.string
            : data.driversImp.frontmatter.string
        }
        enrollUrl="https://online.abigailsdrivingschool.com/enroll/va-driver-improvement?utm_source=abigailsdrivingschool.com&utm_medium=website&utm_campaign=driver_improvement_page&utm_content=bottom_button"
        enrollLabel={intl.formatMessage({ id: "button.enroll" })}
      />
    </Layout>
  )
}

export default injectIntl(DriversImprovement)
