import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  contactEmail: string;
  contactPhone: string;
  address: string;
  links: { name: string; href: string }[];
}

const Footer: React.FC<FooterProps> = ({ contactEmail, contactPhone, address, links }) => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <h2 className="text-lg font-semibold">Contact Us</h2>
          <ul className="mt-2 space-y-2">
            <li className="flex items-center">
              <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
              <a href={`mailto:${contactEmail}`} className="hover:underline">
                {contactEmail}
              </a>
            </li>
            <li className="flex items-center">
              <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
              <a href={`tel:${contactPhone}`} className="hover:underline">
                {contactPhone}
              </a>
            </li>
            <li className="flex items-center">
              <MapPin className="w-5 h-5 mr-2" aria-hidden="true" />
              <span>{address}</span>
            </li>
          </ul>
        </div>
        <nav aria-label="Footer Navigation">
          <ul className="flex space-x-4">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:underline">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;