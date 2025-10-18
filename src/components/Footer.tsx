import { FaInstagram, FaEnvelope } from 'react-icons/fa';
import { siteConfig } from '../site.config';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-300">
              © 2025 Ryleigh Softball | Built with ❤️ and Tailwind
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-colors"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href={siteConfig.socials.email}
              className="text-white hover:text-primary transition-colors"
            >
              <FaEnvelope size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

