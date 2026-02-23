import { motion } from 'framer-motion'

export default function ReservationCTA({ onReserve }) {
  return (
    <section className="section cta-section" id="reserve">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85 }}
        style={{ position: 'relative' }}
      >
        <span className="section-label">Reserve Your Evening</span>

        <h2 className="section-title">
          Your Table Is{' '}
          <span className="gold-text">Waiting</span>
        </h2>

        <div className="divider divider-center" />

        <p className="cta-sub">
          Every evening at Plan B is a new story. Make yours unforgettable.
        </p>

        <div className="cta-actions">
          <button className="btn-primary" onClick={onReserve}>
            Book Your Table
          </button>
          <a
            href="tel:+91XXXXXXXXXX"
            className="btn-outline"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
          >
            Call to Reserve
          </a>
        </div>

        <p className="cta-note">Walk-ins welcome · Open daily · Evening fine dining experience</p>
      </motion.div>
    </section>
  )
}
