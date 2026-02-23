import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: '🌿',
    title: 'Expansive Open Air Seating',
    desc: 'Breathe freely under the open sky with covered and alfresco dining spaces designed for every mood and every season.',
  },
  {
    icon: '👨‍🍳',
    title: 'Exceptional Service',
    desc: 'Our courteous, well-trained team ensures every guest feels seen, welcomed, and thoroughly looked after from arrival to farewell.',
  },
  {
    icon: '🎉',
    title: 'Perfect for Every Gathering',
    desc: 'From intimate dinners for two to grand celebrations for two hundred — Plan B sets the stage beautifully, every time.',
  },
]

export default function WhyPlanB() {
  return (
    <section className="section why-section">
      <div className="section-header" style={{ position: 'relative' }}>
        <span className="section-label">Why Choose Us</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          The Plan B Promise
        </motion.h2>
        <div className="divider divider-center" />
      </div>

      <div className="why-grid">
        {FEATURES.map((f, i) => (
          <motion.div
            key={i}
            className="why-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
          >
            <span className="why-icon" role="img" aria-label={f.title}>{f.icon}</span>
            <h3 className="why-title">{f.title}</h3>
            <p className="why-desc">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
