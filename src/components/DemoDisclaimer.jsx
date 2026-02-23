import { useState } from 'react'

export default function DemoDisclaimer() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="demo-banner" role="banner">
      <p>
        <strong>Demo Website —</strong> This is a demonstration website created for design and
        presentation purposes only. It has no affiliation with the actual Plan B Food Court
        business and does not represent its official online presence. All content, contact details,
        and pricing shown are fictional and for illustrative purposes only.
      </p>
      <button
        className="demo-banner-close"
        onClick={() => setVisible(false)}
        aria-label="Dismiss disclaimer"
      >
        Dismiss
      </button>
    </div>
  )
}
