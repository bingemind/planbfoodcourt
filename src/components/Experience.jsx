import { motion } from 'framer-motion'

const OCCASIONS = [
  'Family gatherings & grand celebrations',
  'Romantic candlelight dinners',
  'Birthday & anniversary parties',
  'Corporate meetups & private events',
  'Casual weekend outings with friends',
]

export default function Experience() {
  return (
    <section className="section experience-section" id="about">
      <div className="experience-grid">

        {/* Image side */}
        <motion.div
          className="experience-image-wrap"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="experience-image-placeholder" />
          <div className="experience-image-border" />
          <div className="experience-image-corner" />
        </motion.div>

        {/* Text side */}
        <motion.div
          className="experience-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="section-label">The Experience</span>
          <h2 className="section-title" style={{ textAlign: 'left' }}>
            Open Air.<br />
            <span className="gold-text">Open Conversations.</span><br />
            Open Hearts.
          </h2>
          <div className="divider" />
          <p style={{ color: 'var(--charcoal)', fontSize: '0.88rem', lineHeight: '1.95' }}>
            Plan B Food Court is not just a restaurant — it is an experience. With expansive open
            seating, covered areas for every season, and curated dining spaces that breathe life
            into every meal, we create the perfect setting for life's most cherished moments.
          </p>

          <ul className="experience-list">
            {OCCASIONS.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  )
}
