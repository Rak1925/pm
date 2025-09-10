import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  // Function to scroll smoothly to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-warm-brown text-cream">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Business Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif font-bold text-2xl mb-4">Pochalu Mutton Shop</h3>
            <p className="text-cream/80 mb-4 leading-relaxed">
              Your trusted local source for premium quality fresh mutton, lamb, and live animals. 
              We pride ourselves on maintaining the highest standards of hygiene and freshness.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products"
                  className="text-cream/80 hover:text-cream transition-colors"
                  onClick={scrollToTop}
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-cream/80 hover:text-cream transition-colors"
                  onClick={scrollToTop}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-cream/80 hover:text-cream transition-colors"
                  onClick={scrollToTop}
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-cream/80 hover:text-cream transition-colors"
                  onClick={scrollToTop}
                >
                  Special Offers
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <p className="text-cream/80 text-sm">
                  10-2-143<br />
                  vidyanagar, karimnagar<br />
                  PIN: 505001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <p className="text-cream/80">7207993867</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <p className="text-cream/80">info@pochalumutton.com</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div className="text-cream/80 text-sm">
                  <p>Mon - Sat: 6:00 AM - 9:00 PM</p>
                  <p>Sunday: 6:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/20 mt-8 pt-8 text-center">
          <p className="text-cream/60 text-sm">
            © {new Date().getFullYear()} Pochalu Mutton Shop. All rights reserved. | 
            Committed to Quality & Freshness
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
