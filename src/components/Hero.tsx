import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToHighlights = () => {
    const element = document.getElementById('highlights');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary via-slate-800 to-slate-900 text-white pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Ryleigh Watts
            <span className="block text-primary mt-2">Passion. Power. Precision.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Softball player | Team Leader
          </p>

          <button
            onClick={scrollToHighlights}
            className="bg-primary text-secondary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-lg"
          >
            Watch Highlights
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-16 text-6xl"
        >
          🥎
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

