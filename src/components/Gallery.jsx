import { motion } from 'framer-motion'

const ITEMS = [
  {
    label: 'Evening Ambience',
    bg: 'linear-gradient(145deg, #0A1A12 0%, #193D28 45%, #0D2418 100%)',
  },
  {
    label: 'Open Air Dining',
    bg: 'linear-gradient(145deg, #1A1000 0%, #3D2800 50%, #2A1C00 100%)',
  },
  {
    label: 'Curated Spaces',
    bg: 'linear-gradient(145deg, #0A0A1A 0%, #1A1A3D 50%, #0D0D28 100%)',
  },
  {
    label: 'Fairy Light Evenings',
    bg: 'linear-gradient(145deg, #1A0A00 0%, #4D2200 50%, #3D1A00 100%)',
  },
  {
    label: 'Celebration Moments',
    bg: 'linear-gradient(145deg, #0D1A0A 0%, #1A3D15 50%, #0A2810 100%)',
  },
  {
    label: 'Culinary Excellence',
    bg: 'linear-gradient(145deg, #1A0A1A 0%, #3D1A3D 50%, #2A0F2A 100%)',
  },
]

export default function Gallery() {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-header">
        <span className="section-label">Moments at Plan B</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          The Ambience Gallery
        </motion.h2>
        <div className="divider divider-center" />
        <p className="section-desc">
          A glimpse into the world that awaits you every evening at Plan B.
        </p>
      </div>

      <div className="gallery-grid">
        {ITEMS.map((item, i) => (
          <motion.div
            key={i}
            className="gallery-item"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.07 }}
          >
            <div
              className="gallery-image"
              style={{ background: item.bg }}
              aria-label={item.label}
            />
            <div className="gallery-hover">
              <span className="gallery-label">{item.label}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
