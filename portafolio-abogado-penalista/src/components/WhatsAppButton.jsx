import React from 'react'

export default function WhatsAppButton(){
  const phone = '573000000000' // Reemplaza por tu número (código país + número, sin signos)
  const text = encodeURIComponent('Hola, necesito asesoría legal.')
  return (
    <a className="whatsapp" href={`https://wa.me/${phone}?text=${text}`} target="_blank" rel="noreferrer">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M..." /></svg>
      WhatsApp
    </a>
  )
}
