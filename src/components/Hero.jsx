import { motion } from 'framer-motion'

const ORBS = [
  { w: 70,  l: '8%',  color: 'rgba(200,164,77,0.55)',  dur: 9,  del: 0,   op: 0.65 },
  { w: 100, l: '22%', color: 'rgba(14,42,35,0.85)',    dur: 13, del: 2.5, op: 0.7  },
  { w: 45,  l: '38%', color: 'rgba(232,197,109,0.45)', dur: 8,  del: 4.5, op: 0.6  },
  { w: 80,  l: '54%', color: 'rgba(200,164,77,0.4)',   dur: 11, del: 1,   op: 0.55 },
  { w: 55,  l: '68%', color: 'rgba(14,42,35,0.7)',     dur: 10, del: 3,   op: 0.65 },
  { w: 90,  l: '82%', color: 'rgba(200,164,77,0.38)',  dur: 9,  del: 5.5, op: 0.5  },
  { w: 38,  l: '14%', color: 'rgba(232,197,109,0.5)',  dur: 7,  del: 6,   op: 0.6  },
  { w: 60,  l: '46%', color: 'rgba(200,164,77,0.35)',  dur: 12, del: 1.5, op: 0.5  },
  { w: 50,  l: '76%', color: 'rgba(14,42,35,0.75)',    dur: 10, del: 7,   op: 0.6  },
  { w: 72,  l: '92%', color: 'rgba(232,197,109,0.3)',  dur: 8,  del: 3.5, op: 0.5  },
  { w: 42,  l: '30%', color: 'rgba(200,164,77,0.5)',   dur: 9,  del: 8,   op: 0.55 },
  { w: 65,  l: '60%', color: 'rgba(14,42,35,0.65)',    dur: 11, del: 0.5, op: 0.6  },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero({ onReserve }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />

      {/* Bokeh / fairy-light particles */}
      <div className="hero-bokeh" aria-hidden="true">
        {ORBS.map((o, i) => (
          <span
            key={i}
            className="bokeh-orb"
            style={{
              width:  o.w,
              height: o.w,
              left:   o.l,
              bottom: '-12%',
              background: o.color,
              '--dur': `${o.dur}s`,
              '--del': `${o.del}s`,
              '--op':  o.op,
            }}
          />
        ))}
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.span
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          Lucknow's Finest Open Air Dining
        </motion.span>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65 }}
        >
          Dine Under<br />
          <em>The Open Sky</em>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.88 }}
        >
          Plan B Food Court — where every evening becomes an unforgettable story
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.08 }}
        >
          <button className="btn-primary" onClick={onReserve}>
            Reserve Your Table
          </button>
          <button
            className="btn-outline"
            onClick={() => scrollTo('#menu')}
          >
            Explore Menu
          </button>
        </motion.div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <div className="scroll-line" />
        <span className="scroll-label">Scroll</span>
      </div>
    </section>
  )
}
