import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaInstagram, FaEnvelope } from 'react-icons/fa';
import { siteConfig } from '../site.config';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Get In Touch
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto mt-4"></div>
          </h2>

          <p className="text-xl text-gray-700 mb-12 mt-8">
            Interested in connecting? Reach out for recruitment opportunities or collaborations.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center gap-8"
          >
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all transform hover:scale-105 text-lg font-semibold"
            >
              <FaInstagram size={24} />
              Instagram
            </a>
            <a
              href={siteConfig.socials.email}
              className="flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all transform hover:scale-105 text-lg font-semibold"
            >
              <FaEnvelope size={24} />
              Email
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

