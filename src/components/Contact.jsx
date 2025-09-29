import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { personal } from '../data/resume';

export default function Contact() {
  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <div className="contact__layout">
          <div className="contact__info">
            <SectionTitle
              eyebrow="Reach out"
              title="Let's work together"
              subtitle="Have a role, a project, or an idea? Send a message — I typically reply within a day or two."
            />

            <motion.ul
              className="contact__details"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <li>
                <Mail size={18} />
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </li>
              <li>
                <Phone size={18} />
                <a href={`tel:${personal.phone}`}>{personal.phone}</a>
              </li>
              <li>
                <MapPin size={18} />
                <span>Addis Ababa, Ethiopia</span>
              </li>
            </motion.ul>
          </div>

          <motion.form
            className="contact__form"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.target;
              const name = form.name.value;
              const email = form.email.value;
              const message = form.message.value;
              window.location.href = `mailto:${personal.email}?subject=Message from ${name}&body=${encodeURIComponent(message)}\n\nFrom: ${email}`;
            }}
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Your name" required />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@email.com" required />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell me about your project or opportunity..." required />
            </div>
            <button type="submit" className="btn btn--primary">
              <Send size={16} />
              Send message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
