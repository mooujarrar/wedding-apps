import { useEffect, useRef, useState } from 'react'
import { parkingUrl, shuttleBookingWidgetUrl, venueUrl } from '../data/events'

export default function ShuttleInfo({ language = 'en' }) {
  const bookingFrameRef = useRef(null)
  const [bookingLoading, setBookingLoading] = useState(Boolean(shuttleBookingWidgetUrl))
  useEffect(() => {
    const handleWidgetMessage = event => {
      if (!/script\.googleusercontent\.com$/.test(event.origin)) return
      if (!event.data) return
      if (event.data.type === 'wedding-shuttle-widget-ready') setBookingLoading(false)
      if (event.data.type === 'wedding-shuttle-widget-height') {
        const height = Number(event.data.height)
        if (!Number.isFinite(height) || height < 120 || height > 700) return
        if (bookingFrameRef.current) bookingFrameRef.current.style.height = `${Math.ceil(height)}px`
      }
    }
    window.addEventListener('message', handleWidgetMessage)
    return () => window.removeEventListener('message', handleWidgetMessage)
  }, [])

  const copy = language === 'de' ? {
    eyebrow: 'SO KOMMT IHR ZUR FEIER',
    title: 'Parken, einsteigen und feiern',
    intro: 'Zur Location gelangt Ihr nur mit dem Shuttle ab dem Parkplatz – mit dem Auto ist die Zufahrt nicht möglich.',
    driveTitle: 'Zum Parkplatz fahren',
    shuttleTitle: 'Wedding-Shuttle nehmen',
    departure: 'Abfahrten vom Parkplatz',
    bookingLoading: 'Shuttle-Zeiten werden geladen …',
    bookingUnavailable: 'Die Online-Buchung wird gerade eingerichtet. Bitte schaut bald wieder vorbei.',
    bookingTitle: 'Shuttle-Plätze buchen',
    arriveTitle: 'An der Location ankommen',
    straight: 'Wir bringen Euch direkt zur Feier.',
    reminder: 'Bitte rechtzeitig zum Parkplatz kommen, damit Ihr Eure gewünschte Abfahrt erreicht.',
  } : {
    eyebrow: 'GETTING TO THE CELEBRATION',
    title: 'Park, hop on & celebrate',
    intro: 'The only way to reach the venue is by shuttle from the parking area – private cars cannot drive to the venue.',
    driveTitle: 'Drive to the parking',
    shuttleTitle: 'Catch the wedding shuttle',
    departure: 'Departures from the parking',
    bookingLoading: 'Loading shuttle times…',
    bookingUnavailable: 'Online booking is being set up. Please check back soon.',
    bookingTitle: 'Reserve a shuttle seat',
    arriveTitle: 'Arrive at the venue',
    straight: 'We’ll take you straight to the celebration.',
    reminder: 'Please make your way to the parking area in time for your preferred departure.',
  }
  return <section className="shuttle-panel">
    <p className="shuttle-eyebrow">{copy.eyebrow}</p>
    <h2 className="shuttle-title font-display">{copy.title}</h2>
    <p className="shuttle-intro">{copy.intro}</p>
    <div className="shuttle-route">
      <article className="shuttle-stop">
        <span className="shuttle-stop-number">01</span>
        <svg className="shuttle-stop-icon" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M5 29v-5.5c0-1.8 1.2-3.3 3-3.8l5-1.3 5.2-7.1a4 4 0 0 1 3.2-1.6h8.8a4 4 0 0 1 3.3 1.7l4.8 6.7 4.1 1.3a4 4 0 0 1 2.8 3.8V29H5Z" />
          <path d="m15 18.5 4.2-6h10.3l4.3 6H15Zm-6.5 4h3m25 0h3" />
          <path d="M5 26h40v3H5z" fill="#f1d8ce" stroke="none" />
          <circle cx="13" cy="29" r="3.2" fill="#fffaf4" />
          <circle cx="13" cy="29" r="1.4" fill="#bd9b61" stroke="none" />
          <circle cx="36" cy="29" r="3.2" fill="#fffaf4" />
          <circle cx="36" cy="29" r="1.4" fill="#bd9b61" stroke="none" />
        </svg>
        <h3>{copy.driveTitle}</h3>
        <a className="shuttle-map-link" href={parkingUrl} target="_blank" rel="noreferrer">Parkplatz Margarethenhöhe <span aria-hidden="true">↗</span></a>
      </article>
      <article className="shuttle-stop shuttle-stop--highlight">
        <span className="shuttle-stop-number">02</span>
        <svg className="shuttle-stop-icon" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M7 32V15a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v17H7Z" />
          <path d="M11 15h8v8h-8zm12 0h12v8H23z" />
          <path d="M7 26h32m-8 0v6m-15-6v6" />
          <path d="M10 28h3m22 0h1" />
          <circle cx="14" cy="33" r="3" fill="#fffaf4" />
          <circle cx="14" cy="33" r="1.3" fill="#bd9b61" stroke="none" />
          <circle cx="34" cy="33" r="3" fill="#fffaf4" />
          <circle cx="34" cy="33" r="1.3" fill="#bd9b61" stroke="none" />
        </svg>
        <h3>{copy.shuttleTitle}</h3>
        <p className="shuttle-departure-label">{copy.departure}</p>
        {shuttleBookingWidgetUrl
          ? <div className="shuttle-booking-widget">
              {bookingLoading && <div className="shuttle-booking-loading" role="status">
                <span className="shuttle-booking-spinner" aria-hidden="true" />
                <span>{copy.bookingLoading}</span>
              </div>}
              <iframe
                className="shuttle-booking-frame"
                src={`${shuttleBookingWidgetUrl}?lang=${language}`}
                title={copy.bookingTitle}
                loading="lazy"
                ref={bookingFrameRef}
              />
            </div>
          : <p className="shuttle-booking-unavailable">{copy.bookingUnavailable}</p>}
      </article>
      <article className="shuttle-stop">
        <span className="shuttle-stop-number">03</span>
        <svg className="shuttle-stop-icon" viewBox="0 0 48 48" aria-hidden="true">
          <path d="m8 22 16-13 16 13M13 20v18h22V20M20 38V26h8v12" />
          <path d="M18 17h12" />
          <path d="m21 17 3-4 3 4" />
        </svg>
        <h3>{copy.arriveTitle}</h3>
        <a className="shuttle-map-link" href={venueUrl} target="_blank" rel="noreferrer">Milchhäuschen Königswinter <span aria-hidden="true">↗</span></a>
        <p className="shuttle-stop-note">{copy.straight}</p>
      </article>
    </div>
    <p className="shuttle-reminder">{copy.reminder}</p>
  </section>
}
