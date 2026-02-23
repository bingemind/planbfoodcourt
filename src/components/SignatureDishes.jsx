import { motion } from 'framer-motion'

const DISHES = [
  {
    name: 'Aloo Tikki Chaat',
    category: 'Street Classics',
    desc: 'Crispy potato patties with tangy chutneys, a Lucknowi street favourite elevated.',
    bg: 'linear-gradient(145deg, #2D1B00 0%, #5A2E08 45%, #3D1F08 100%)',
  },
  {
    name: 'Paani Batase',
    category: 'Chaat Speciality',
    desc: 'House-made spiced water with perfectly hollow puris — pure nostalgia in every bite.',
    bg: 'linear-gradient(145deg, #0D2818 0%, #184D2E 50%, #0A1F12 100%)',
  },
  {
    name: 'Premium Momos',
    category: 'Signature Bites',
    desc: 'Steamed and fried dumplings with secret-recipe dipping sauces.',
    bg: 'linear-gradient(145deg, #1A0D2E 0%, #2A1450 50%, #150A26 100%)',
  },
  {
    name: 'Dal Makhani',
    category: 'North Indian Classics',
    desc: 'Slow-cooked overnight — rich, buttery, and soul-warming in every spoonful.',
    bg: 'linear-gradient(145deg, #2A0A0A 0%, #5C1A0A 50%, #3D0F0F 100%)',
  },
  {
    name: 'Tandoori Platter',
    category: 'Grill Masters',
    desc: 'Smoky kebabs and tikkas fresh from our traditional clay tandoor.',
    bg: 'linear-gradient(145deg, #2D1A00 0%, #5C3800 50%, #3D2200 100%)',
  },
  {
    name: 'Fusion Starters',
    category: "Chef's Special",
    desc: 'East-meets-West creations that surprise and delight with every visit.',
    bg: 'linear-gradient(145deg, #0A1A2E 0%, #0F2A4A 50%, #081520 100%)',
  },
]

export default function SignatureDishes() {
  return (
    <section className="section dishes-section" id="menu">
      <div className="section-header">
        <span className="section-label">Culinary Highlights</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Signature Dishes
        </motion.h2>
        <div className="divider divider-center" />
        <p className="section-desc">
          From beloved street classics to chef-crafted specialties — every dish tells a story.
        </p>
      </div>

      <div className="dishes-grid">
        {DISHES.map((dish, i) => (
          <motion.div
            key={i}
            className="dish-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.07 }}
          >
            <div className="dish-image" style={{ background: dish.bg }} />
            <div className="dish-overlay" />
            <div className="dish-info">
              <div className="dish-category">{dish.category}</div>
              <div className="dish-name">{dish.name}</div>
              <div className="dish-desc">{dish.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
