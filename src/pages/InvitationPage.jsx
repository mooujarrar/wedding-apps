import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import GoogleMap from '../components/GoogleMap'
import AccommodationOptions from '../components/AccommodationOptions'
import Countdown from '../components/Countdown'
import OpeningCurtain from '../components/OpeningCurtain'
import Petals from '../components/Petals'
import RsvpForm from '../components/RsvpForm'
import AgendaIcon from '../components/AgendaIcon'
import ShuttleInfo from '../components/ShuttleInfo'
import { venueUrl } from '../data/events'

const translations = {
  en: {
    married: 'Are getting married',
    datePrefix: 'on',
    date: 'Friday, 18 June 2027',
    still: 'Still',
    toGo: 'to go!',
    venue: 'SEE THE VENUE',
    download: 'DOWNLOAD INVITATION CARD',
    venueTitle: 'Venue Location',
    agendaEyebrow: 'THE WEDDING DAY',
    agendaTitle: 'A day to celebrate',
    agendaIntro: 'Here’s how our day together will unfold',
    agenda: [
      ['gathering', '2:00 PM', 'Gather at the venue', 'Please arrive promptly so the ceremony can start on time.'],
      ['ceremony', '3:00–4:00 PM', 'Wedding ceremony', 'A moment to say “I do.”'],
      ['coffee', '4:00–6:00 PM', 'Coffee, cake & photos', 'Sweet treats and time together.'],
      ['activities', '6:00–7:00 PM', 'Mingling & activities', 'Relax, chat and enjoy some fun.'],
      ['dinner', '7:00–9:00 PM', 'Dinner', 'A lovely meal with everyone.'],
      ['celebration', 'From 9:00 PM', 'Let’s celebrate', 'Good music and dancing to end the day.'],
    ],
    giftEyebrow: 'A LITTLE WISH FOR OUR WEDDING',
    giftTitle: 'Our greatest gift is having you',
    giftMessage: 'Above all, we wish for health, happiness, and many wonderful memories together. If you would nevertheless like to give us something, we would be delighted with a contribution to our shared home and to our first journey as a married couple.',
    contactMessage: 'Can’t wait to celebrate that moment with family and friends!',
    contactTitle: 'Contact Judith (the Maid of Honor) for the program',
    email: 'Email:', mobile: 'Mobile/WhatsApp:',
    join: 'Join us in our happiness!',
    previous: 'Previous slide',
    next: 'Next slide',
  },
  de: {
    married: 'Heiraten',
    datePrefix: 'am',
    date: 'Freitag, 18. Juni 2027',
    still: 'Noch',
    toGo: 'bis dahin!',
    venue: 'LOCATION ANSEHEN',
    download: 'EINLADUNGSKARTE HERUNTERLADEN',
    venueTitle: 'Location',
    agendaEyebrow: 'DER HOCHZEITSTAG',
    agendaTitle: 'Ein Tag zum Feiern',
    agendaIntro: 'So sieht unser gemeinsamer Tag aus',
    agenda: [
      ['gathering', '14:00 Uhr', 'Ankunft an der Location', 'Bitte pünktlich erscheinen, damit die Zeremonie rechtzeitig beginnen kann.'],
      ['ceremony', '15:00–16:00 Uhr', 'Hochzeitszeremonie', 'Der Moment, in dem wir „Ja“ sagen.'],
      ['coffee', '16:00–18:00 Uhr', 'Kaffee, Kuchen & Fotos', 'Süße Köstlichkeiten und gemeinsame Zeit.'],
      ['activities', '18:00–19:00 Uhr', 'Geselligkeit & Aktivitäten', 'Entspannen, plaudern und Spaß haben.'],
      ['dinner', '19:00–21:00 Uhr', 'Abendessen', 'Ein leckeres Essen mit Euch allen.'],
      ['celebration', 'Ab 21:00 Uhr', 'Lasst uns feiern', 'Gute Musik und Tanzen bis zum Tagesende.'],
    ],
    giftEyebrow: 'EIN KLEINER WUNSCH ZUR HOCHZEIT',
    giftTitle: 'Das schönste Geschenk seid Ihr',
    giftMessage: 'Am meisten wünschen wir uns Gesundheit, Glück und ein Leben voller gemeinsamer Abenteuer. Wenn Ihr uns zusätzlich etwas schenken möchtet, freuen wir uns über einen kleinen finanziellen Beitrag der uns dabei hilft, unser gemeinsames Zuhause zu gestalten.',
    contactMessage: 'Wir können es kaum erwarten, diesen besonderen Moment mit Euch zu feiern!',
    contactTitle: 'Kontaktiert Judith (die Trauzeugin) für Programm',
    email: 'E-Mail:', mobile: 'Handy/WhatsApp:',
    join: 'Feiert mit uns in unserer Freude!',
    previous: 'Vorherige Seite',
    next: 'Nächste Seite',
  },
}

export default function InvitationPage() {
  const { language: routeLanguage } = useParams()
  const navigate = useNavigate()
  const language = routeLanguage === 'de' ? 'de' : 'en'
  const copy = translations[language]
  const [slide, setSlide] = useState(0)

  const slides = useMemo(() => [
    <div className="text-center"><h1 className="font-display text-6xl font-bold text-[#7b4e59]">Nina</h1><span className="font-display text-3xl text-[#7b4e59]">&</span><h1 className="font-display text-6xl font-bold text-[#7b4e59]">Mohyiddine</h1><h3 className="mt-2 uppercase tracking-[0.3em] text-[#7b4e59]">{copy.married}</h3><p className="mt-8 uppercase tracking-wider">{copy.datePrefix} <b className="text-[#7b4e59]">{copy.date}</b>, {language === 'de' ? 'im' : 'in the'} <b className="text-[#7b4e59]">Siebengebirge</b></p></div>,
    <div className="flex flex-col items-center gap-5"><p className="font-display text-4xl text-[#7b4e59]">{copy.still}</p><Countdown language={language} /><p className="font-display text-4xl text-[#7b4e59]">{copy.toGo}</p><div className="flex flex-wrap justify-center gap-3"><a href={venueUrl} target="_blank" rel="noreferrer" className="rounded-xl bg-[#7b4e59] px-4 py-3 text-xs font-bold text-white">{copy.venue}</a><a href={`/assets/invitation-card-${language}.pdf`} download={`Nina-and-Mohyiddine-Wedding-Invitation-${language}.pdf`} className="rounded-xl bg-[#7b4e59] px-4 py-3 text-xs font-bold text-white">{copy.download}</a></div></div>,
    <section className="venue-panel"><h2 className="venue-title font-display">{copy.venueTitle}</h2><div className="venue-grid"><GoogleMap className="venue-map" /><AccommodationOptions language={language} /></div></section>,
    <ShuttleInfo language={language} />,
    <section className="agenda-panel"><p className="agenda-eyebrow">{copy.agendaEyebrow}</p><h2 className="agenda-title font-display">{copy.agendaTitle}</h2><p className="agenda-intro">{copy.agendaIntro}</p><ol className="agenda-list">{copy.agenda.map(([type, time, title, description]) => <li key={type}><span className="agenda-icon"><AgendaIcon type={type} /></span><time>{time}</time><span className={`agenda-description${type === 'ceremony' ? ' agenda-description--ceremony' : ''}`}><span className="agenda-description-title">{title}</span><small>{description}</small></span></li>)}</ol></section>,
    <RsvpForm language={language} />,
    <section className="gift-contact-panel">
      <div className="gift-stickers" aria-hidden="true"><span className="gift-sticker gift-sticker--heart"><svg viewBox="0 0 48 48"><path d="M24 40S7 30 7 17.5C7 11.7 11.2 8 16.3 8c3.4 0 6.3 1.7 7.7 4.5C25.4 9.7 28.3 8 31.7 8 36.8 8 41 11.7 41 17.5C41 30 24 40 24 40Z" /></svg></span><span className="gift-sticker gift-sticker--gift"><svg viewBox="0 0 48 48"><path d="M8 21h32v19H8zM5 15h38v8H5zM24 15v25M24 15c-7 0-10-2-10-6 0-2 1.5-4 4-4 4 0 6 5 6 10Zm0 0c7 0 10-2 10-6 0-2-1.5-4-4-4-4 0-6 5-6 10Z" /></svg></span><span className="gift-sticker gift-sticker--home"><svg viewBox="0 0 48 48"><path d="M7 23 24 8l17 15M11 20v20h26V20M20 40V28h8v12" /></svg></span></div>
      <p className="gift-eyebrow">{copy.giftEyebrow}</p><h2 className="gift-title font-display">{copy.giftTitle}</h2><p className="gift-message">{copy.giftMessage}</p><div className="gift-divider"><span>♡</span></div>
      <div className="judith-contact"><p>{copy.contactMessage}</p><h3>{copy.contactTitle}</h3><dl><div><dt>{copy.mobile}</dt><dd>+4915788203525</dd></div></dl></div>
    </section>,
  ], [language, copy])

  const move = direction => setSlide(current => Math.min(slides.length - 1, Math.max(0, current + direction)))
  useEffect(() => { const onKeyDown = event => { if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1) }; window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown) }, [slides.length])

  const changeLanguage = nextLanguage => navigate(`/invitation/${nextLanguage}`)

  return <main className={`invitation-page relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16 text-[#7b4e59] ${slide === 2 ? 'invitation-page--venue' : slide === 1 ? 'invitation-page--countdown' : slide === 3 ? 'invitation-page--shuttle' : slide === 4 ? 'invitation-page--agenda' : slide === 5 ? 'invitation-page--rsvp' : slide === 6 ? 'invitation-page--contact' : ''}`}><OpeningCurtain /><Petals />
    <button type="button" className="standesamt-language" onClick={() => changeLanguage(language === 'de' ? 'en' : 'de')} aria-label={language === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}><span aria-hidden="true">{language === 'de' ? 'EN' : 'DE'}</span> {language === 'de' ? 'English' : 'Deutsch'}</button>
    <div className={`invitation-content relative z-1 w-full text-center ${slide === 2 ? 'invitation-content--venue' : slide === 3 ? 'invitation-content--shuttle' : slide === 4 ? 'invitation-content--agenda' : slide === 6 ? 'invitation-content--contact' : 'max-w-xl'}`}><div className={`fade-in min-h-112.5 content-center ${slide === 2 ? 'venue-stage' : slide === 3 ? 'shuttle-stage' : slide === 4 ? 'agenda-stage' : slide === 5 ? 'rsvp-stage' : slide === 6 ? 'gift-stage' : ''}`}>{slides[slide]}</div><p className="mt-8 font-display text-2xl font-bold text-[#7b4e59]">{copy.join}</p><div className={`invitation-nav fixed bottom-8 left-0 right-0 z-10 flex items-center justify-between px-5 sm:absolute sm:bottom-0 sm:translate-y-20 ${slide === 3 ? 'invitation-nav--shuttle' : slide === 4 ? 'invitation-nav--agenda' : slide === 5 ? 'invitation-nav--rsvp' : slide === 6 ? 'invitation-nav--contact' : ''}`}><button type="button" aria-label={copy.previous} disabled={slide === 0} onClick={() => move(-1)} className="grid h-12 w-12 place-items-center rounded-full bg-[#7b4e59]/95 text-2xl text-white shadow disabled:cursor-not-allowed disabled:opacity-40">←</button><span className="font-bold text-[#7b4e59]">{slide + 1} / {slides.length}</span><button type="button" aria-label={copy.next} disabled={slide === slides.length - 1} onClick={() => move(1)} className="grid h-12 w-12 place-items-center rounded-full bg-[#7b4e59]/95 text-2xl text-white shadow disabled:cursor-not-allowed disabled:opacity-40">→</button></div></div>
  </main>
}
