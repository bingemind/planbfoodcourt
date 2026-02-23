import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const TIMES = [
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM', '10:00 PM',
]

const EMPTY_FORM = {
  name: '', phone: '', date: '', time: '',
  guests: '2', occasion: '', requests: '',
}

export default function ReservationModal({ isOpen, onClose }) {
  const [form, setForm]       = useState(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => setSubmitted(false), 400)
    setTimeout(() => setForm(EMPTY_FORM), 800)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={e => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, y: 44, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
          >
            <button className="modal-close" onClick={handleClose} aria-label="Close">✕</button>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="section-label">Table Reservation</span>
                  <h2 className="modal-title">Reserve Your Evening</h2>
                  <p className="modal-sub">Fill in your details and we'll confirm your table shortly.</p>

                  <form onSubmit={handleSubmit}>
                    <div className="form-grid">

                      <div className="form-group">
                        <label className="form-label" htmlFor="name">Full Name</label>
                        <input
                          id="name" name="name" type="text"
                          className="form-input"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="phone">Phone Number</label>
                        <input
                          id="phone" name="phone" type="tel"
                          className="form-input"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="date">Preferred Date</label>
                        <input
                          id="date" name="date" type="date"
                          className="form-input"
                          value={form.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="time">Preferred Time</label>
                        <select
                          id="time" name="time"
                          className="form-select"
                          value={form.time}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select time</option>
                          {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="guests">Number of Guests</label>
                        <select
                          id="guests" name="guests"
                          className="form-select"
                          value={form.guests}
                          onChange={handleChange}
                        >
                          {[1,2,3,4,5,6,7,8,'9+'].map(n => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="occasion">Occasion</label>
                        <select
                          id="occasion" name="occasion"
                          className="form-select"
                          value={form.occasion}
                          onChange={handleChange}
                        >
                          <option value="">Select occasion</option>
                          <option>Birthday Celebration</option>
                          <option>Anniversary</option>
                          <option>Family Gathering</option>
                          <option>Corporate Event</option>
                          <option>Casual Dining</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div className="form-group full">
                        <label className="form-label" htmlFor="requests">Special Requests</label>
                        <textarea
                          id="requests" name="requests"
                          className="form-textarea"
                          value={form.requests}
                          onChange={handleChange}
                          placeholder="Dietary requirements, seating preferences, or special arrangements..."
                        />
                      </div>

                    </div>

                    <button type="submit" className="btn-primary form-submit">
                      Confirm Reservation
                    </button>
                    <p className="modal-note">
                      Our team will contact you within 2 hours to confirm your reservation.<br />
                      For immediate assistance, please call us directly.
                    </p>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  className="modal-success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="modal-success-icon">✓</div>

                  <h2 className="modal-title" style={{ marginBottom: '10px' }}>
                    Reservation Requested
                  </h2>
                  <p style={{ color: 'var(--charcoal)', fontSize: '0.88rem', lineHeight: '1.75', marginBottom: '32px' }}>
                    Thank you, <strong style={{ color: 'var(--ivory)' }}>{form.name}</strong>!
                    We've received your request for{' '}
                    <strong style={{ color: 'var(--ivory)' }}>{form.guests}</strong>{' '}
                    {form.guests === '1' ? 'guest' : 'guests'} on{' '}
                    <strong style={{ color: 'var(--ivory)' }}>{form.date || 'your chosen date'}</strong>.
                    <br /><br />
                    Our team will call you shortly to confirm your table.
                  </p>

                  <button className="btn-primary" onClick={handleClose}>
                    Done
                  </button>
                  <p className="modal-note" style={{ marginTop: '18px' }}>
                    This is a demo website. No actual reservation has been made.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
