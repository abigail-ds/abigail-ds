// Track intent without sending customer names or numbers. Page views keep the
// query string so UTM campaign parameters reach GA4; click events send host + path only.
export const onClientEntry = () => {
  document.addEventListener("click", event => {
    const link = event.target.closest && event.target.closest("a[href]")
    if (!link) return
    const url = new URL(link.href, window.location.href)
    let name
    if (url.protocol === "tel:") name = "call_click"
    else if (url.protocol === "sms:") name = "text_click"
    else if (url.hostname.endsWith(".setmore.com")) name = "booking_click"
    else if (url.hostname === "online.abigailsdrivingschool.com" && url.pathname.startsWith("/enroll/")) name = "course_enrollment_click"
    else if (link.classList.contains("course-enroll-button") || link.classList.contains("popular-course-enroll")) name = url.origin === window.location.origin ? "program_selection_click" : "course_enrollment_click"
    else if (link.classList.contains("course-learn-button")) name = "course_details_click"
    if (!name) return
    const parameters = {
      page_path: window.location.pathname,
      language: window.location.pathname.startsWith("/es/") ? "es" : "en",
      destination: ["https:", "http:"].includes(url.protocol) ? url.hostname + url.pathname : url.protocol,
      transport_type: "beacon",
    }
    if (name === "course_enrollment_click") parameters.course = url.pathname.split("/")[2] || ""
    if (typeof window.gtag === "function") window.gtag("event", name, parameters)
    else {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: name, ...parameters })
    }
  })
}

export const onRouteUpdate = ({ prevLocation }) => {
  if (prevLocation && typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: window.location.pathname,
      page_location: window.location.origin + window.location.pathname + window.location.search,
    })
  }
}
