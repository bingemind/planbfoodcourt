import { motion } from 'framer-motion'

const REVIEWS = [
  {
    text: 'Wonderful experience! The staff was courteous and exceptionally well-trained. The open-air seating creates an ambiance unlike any other restaurant in Lucknow.',
    author: 'Priya S.',
    initials: 'PS',
    rating: 5,
    source: 'Google Review',
  },
  {
    text: 'Perfect open-area seating with great ambiance. Loved the spacious layout — ideal for family gatherings, celebrations, and just about any special occasion.',
    author: 'Rahul M.',
    initials: 'RM',
    rating: 5,
    source: 'Google Review',
  },
  {
    text: 'Food is tasty and the atmosphere is absolutely relaxing. Plan B is now our go-to spot for weekend dinners. Highly recommend to anyone looking for a great evening out.',
    author: 'Ananya K.',
    initials: 'AK',
    rating: 5,
    source: 'Google Review',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden:   { opacity: 0, y: 28 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

export default function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="section-header">
        <span className="section-label">Our Guests Say</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Loved by the{' '}
          <span className="gold-text">People of Lucknow</span>
        </motion.h2>
        <div className="divider divider-center" />
      </div>

      <motion.div
        className="reviews-stats"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div className="stat-item">
          <div className="stars">
            {[1, 2, 3, 4, 5].map(s => <span key={s} className="star">★</span>)}
          </div>
          <span className="stat-number">4.3+</span>
          <span className="stat-label">Google Rating</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">1000+</span>
          <span className="stat-label">Happy Diners</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">5★</span>
          <span className="stat-label">Service Excellence</span>
        </div>
      </motion.div>

      <motion.div
        className="reviews-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {REVIEWS.map((r, i) => (
          <motion.div key={i} className="review-card" variants={cardVariants}>
            <div className="stars">
              {Array.from({ length: r.rating }).map((_, s) => (
                <span key={s} className="star" style={{ fontSize: '0.78rem' }}>★</span>
              ))}
            </div>
            <p className="review-text">{r.text}</p>
            <div className="review-author">
              <div className="review-avatar">{r.initials}</div>
              <div>
                <div className="review-name">{r.author}</div>
                <div className="review-meta">{r.source}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
