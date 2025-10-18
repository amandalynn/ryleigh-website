import { useState } from 'react';
import { HiBars3, HiXMark } from 'react-icons/hi2';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-secondary/95 backdrop-blur-sm z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-white text-xl font-bold flex items-center gap-2">
            Ryleigh Watts <span className="text-2xl">🥎</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-primary transition">
              Home
            </button>
            <button onClick={() => scrollToSection('highlights')} className="text-white hover:text-primary transition">
              Highlights
            </button>
            <button onClick={() => scrollToSection('stats')} className="text-white hover:text-primary transition">
              Stats
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-primary transition">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiXMark size={24} /> : <HiBars3 size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary/95 backdrop-blur-sm">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left px-3 py-2 text-white hover:text-primary transition"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('highlights')}
              className="block w-full text-left px-3 py-2 text-white hover:text-primary transition"
            >
              Highlights
            </button>
            <button
              onClick={() => scrollToSection('stats')}
              className="block w-full text-left px-3 py-2 text-white hover:text-primary transition"
            >
              Stats
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-3 py-2 text-white hover:text-primary transition"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

