import { useState } from 'react'
import { addDoc, collection, Timestamp } from 'firebase/firestore'
import { db } from '../firebase'

export default function RsvpForm({ language = 'en' }) {
  const copy = language === 'de' ? {
    intro: 'Sagt uns, wer dabei sein wird.', deadline: 'Wir bitten um Antwort bis zum', date: '31. März 2027',
    name: 'Name', attending: 'Teilnahme', music: 'Musikwunsch', namePlaceholder: 'Name des Gasts',
    yes: 'Ja', no: 'Nein', optional: 'Optional', submit: 'Antwort senden',
    required: 'Bitte mindestens einen Namen eintragen.', sending: 'Antwort wird gesendet...',
    success: 'Vielen Dank für eure Antwort. Wir melden uns!', error: 'Beim Senden ist etwas schiefgegangen. Bitte versucht es erneut.',
  } : {
    intro: 'Let us know who will be joining us.', deadline: 'We ask that you respond by', date: 'March 31, 2027',
    name: 'Name', attending: 'Attending', music: 'Music wish', namePlaceholder: 'Guest name',
    yes: 'Yes', no: 'No', optional: 'Optional', submit: 'Submit RSVP',
    required: 'Please enter at least one guest name.', sending: 'Sending your RSVP...', 
    success: 'Thank you for your RSVP. We will be in touch!', error: 'Something went wrong while sending your RSVP. Please try again.',
  }
  const [guestCount, setGuestCount] = useState('3')
  const [guests, setGuests] = useState(Array.from({ length: 3 }, () => ({ name: '', attendance: 'yes', musicWish: '' })))
  const [status, setStatus] = useState('')
  const namedGuests = guests.filter(guest => guest.name.trim())
  const updateGuest = (index, key, value) => setGuests(current => current.map((guest, guestIndex) => guestIndex === index ? { ...guest, [key]: value } : guest))
  const addGuestRow = () => {
    setGuests(current => [...current, { name: '', attendance: 'yes', musicWish: '' }])
    setGuestCount(current => (parseInt(current) + 1).toString())
  }
  const submitRsvp = async () => {
    if (!namedGuests.length) { setStatus(copy.required); return }
    setStatus(copy.sending)
    try {
      await addDoc(collection(db, 'rsvps'), { guests: namedGuests.map(guest => ({ ...guest, name: guest.name.trim() })), timestamp: Timestamp.now(), wedding: 'Nina & Mohyiddine' })
      setStatus(copy.success)
    } catch (error) {
      console.error(error)
      setStatus(copy.error)
    }
  }
  return <section className="rsvp-panel">
    <header className="rsvp-heading">
      <h2 className="font-display">RSVP</h2>
      <p>{copy.intro}<br />{copy.deadline} <strong>{copy.date}</strong>.</p>
    </header>
    {guests.length > 0 && <div className="rsvp-table-wrap"><table className="rsvp-guest-table"><thead><tr><th>{copy.name}</th><th>{copy.attending}</th><th>{copy.music}</th></tr></thead><tbody>{guests.map((guest, index) => <tr key={index}><td><input value={guest.name} onChange={event => updateGuest(index, 'name', event.target.value)} placeholder={copy.namePlaceholder} /></td><td><select value={guest.attendance} onChange={event => updateGuest(index, 'attendance', event.target.value)}><option value="yes">{copy.yes}</option><option value="no">{copy.no}</option></select></td><td><input value={guest.musicWish} onChange={event => updateGuest(index, 'musicWish', event.target.value)} placeholder={copy.optional} /></td></tr>)}</tbody></table>
    <div className="rsvp-actions">
      <button type="button" onClick={addGuestRow} className="add-guest-button">
        <img src="/assets/img/emoji-add.svg" alt="" aria-hidden="true" width="36" height="36" />
      </button>
    </div>
    <button type="button" onClick={submitRsvp} className="rsvp-action rsvp-submit" disabled={!namedGuests.length}>{copy.submit}</button>
    </div>}
    {status && <p className="rsvp-status" role="status">{status}</p>}
  </section>
}
