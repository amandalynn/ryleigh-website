import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const highlights = [
  {
    title: "Pitching Highlights",
    description: "Dominant performances on the mound with precision and power.",
    icon: "⚡",
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "Game Photos",
    description: "Capturing the intensity and passion of every game.",
    icon: "📸",
    color: "from-blue-400 to-purple-500"
  },
  {
    title: "Training & Dedication",
    description: "Endless hours of practice perfecting every aspect of the game.",
    icon: "💪",
    color: "from-green-400 to-teal-500"
  }
];

const Highlights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="highlights" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Highlights
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto mt-4"></div>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${highlight.color} flex items-center justify-center text-4xl`}>
                {highlight.icon}
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-3">
                {highlight.title}
              </h3>
              <p className="text-gray-600">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;

