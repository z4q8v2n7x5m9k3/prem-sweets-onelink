import { site, stores } from '../data/site'

// Prem Sweets as a contact for the phone book
export function saveContact() {
  const card = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:;Prem Sweets;;;', 'FN:Prem Sweets', 'ORG:Prem Sweets',
    ...site.phones.map((p) => `TEL;TYPE=WORK,VOICE:+${p.e164}`),
    `URL:${site.website}`,
    `ADR;TYPE=WORK:;;${stores[0].address.replace(/,/g, '\\,')};;;;India`,
    'NOTE:Kud patisa and mithai since 1925', 'END:VCARD',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([card], { type: 'text/vcard;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'Prem Sweets.vcf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
}
