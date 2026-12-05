/**
 * Form delivery. No CRM is connected in this build, so a submission opens the
 * visitor's mail client with the message addressed to the organisation inbox.
 * Set VITE_FORM_ENDPOINT to POST JSON to an API instead (Mailchimp, Formspree,
 * a Supabase function, etc.) without touching the components.
 */
const ORGANISATION_EMAIL = 'hello@gpndigitalgenz.org'

function buildMailto({ subject, fields }) {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\r\n')

  return `mailto:${ORGANISATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export async function submitForm({ subject, fields }) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ subject, ...fields }),
    })
    if (!response.ok) throw new Error('The form service did not accept the message.')
    return { delivered: 'api' }
  }

  window.location.href = buildMailto({ subject, fields })
  return { delivered: 'mail' }
}
