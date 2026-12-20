const SPREADSHEET_ID = '1fRFghcKxo8JxP4ECxH5-8GQGww2psnyLFEsl0vmWxtA'
const FIRST_DATA_ROW = 3
const TIME_COLUMN = 1
const NAME_COLUMN = 2

function doGet(event) {
  const template = HtmlService.createTemplateFromFile('index')
  template.language = event && event.parameter && event.parameter.lang === 'de' ? 'de' : 'en'
  return template.evaluate()
    .setTitle('Wedding shuttle booking')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
}

function getSlotAvailability() {
  return readSlotAvailability_()
}

function reserveSlot(time, guestName) {
  const normalizedTime = normalizeTime_(time)
  const normalizedName = String(guestName || '').replace(/\s+/g, ' ').trim()
  if (!normalizedTime) throw new Error('Please select a valid departure time.')
  if (!normalizedName || normalizedName.length > 100) throw new Error('Enter a name of up to 100 characters.')

  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const sheet = getBookingSheet_()
    const lastRow = sheet.getLastRow()
    if (lastRow < FIRST_DATA_ROW) {
      return { ok: false, reason: 'full', slots: readSlotAvailability_() }
    }

    const rows = sheet.getRange(FIRST_DATA_ROW, TIME_COLUMN, lastRow - FIRST_DATA_ROW + 1, 2).getDisplayValues()
    const availableRow = rows.findIndex(row => normalizeTime_(row[0]) === normalizedTime && !row[1].trim())
    if (availableRow < 0) {
      return { ok: false, reason: 'full', slots: readSlotAvailability_() }
    }

    const target = sheet.getRange(FIRST_DATA_ROW + availableRow, NAME_COLUMN)
    target.setNumberFormat('@')
    target.setValue(normalizedName)
    SpreadsheetApp.flush()
    return { ok: true, time: normalizedTime, slots: readSlotAvailability_() }
  } finally {
    lock.releaseLock()
  }
}

function readSlotAvailability_() {
  const sheet = getBookingSheet_()
  const lastRow = sheet.getLastRow()
  if (lastRow < FIRST_DATA_ROW) return []

  const rows = sheet.getRange(FIRST_DATA_ROW, TIME_COLUMN, lastRow - FIRST_DATA_ROW + 1, 2).getDisplayValues()
  const slots = {}
  rows.forEach(row => {
    const time = normalizeTime_(row[0])
    if (!time) return
    if (!slots[time]) slots[time] = { time, capacity: 0, available: 0 }
    slots[time].capacity += 1
    if (!row[1].trim()) slots[time].available += 1
  })

  return Object.keys(slots).sort().map(time => slots[time])
}

function getBookingSheet_() {
  const sheets = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()
  if (!sheets.length) throw new Error('The shuttle booking sheet has no tabs.')
  return sheets[0]
}

function normalizeTime_(value) {
  const time = String(value || '').trim()
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? time : ''
}
