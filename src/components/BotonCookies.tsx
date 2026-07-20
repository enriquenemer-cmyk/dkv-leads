'use client'

/* Botón para RETIRAR o cambiar el consentimiento de cookies.
   La AEPD exige que retirar el consentimiento sea tan fácil como darlo:
   borra la decisión guardada y recarga, con lo que el banner vuelve a salir. */
export default function BotonCookies() {
  const reset = () => {
    try { localStorage.removeItem('dkv-cookie-consent') } catch { /* noop */ }
    window.location.reload()
  }
  return (
    <button
      onClick={reset}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 22px',
        borderRadius: 999, border: 'none', cursor: 'pointer',
        background: 'linear-gradient(135deg,#095751,#0d6b5f)', color: '#fff',
        fontSize: 14.5, fontWeight: 700, fontFamily: 'inherit',
        boxShadow: '0 12px 26px -12px rgba(9,87,81,.6)', margin: '4px 0 18px',
      }}
    >
      🍪 Cambiar o retirar mi consentimiento
    </button>
  )
}
