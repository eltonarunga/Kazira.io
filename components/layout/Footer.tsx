import React from 'react';
import { Link } from 'react-router-dom';
import {
  DIVISION_LINKS,
  JOB_SCANNER_URL,
  JOTFORM_UPDATES_URL,
  KAARB_URL,
  TWITTER_URL,
  VENTURES,
} from '../../constants';
import Logo from '../common/Logo';
import SafeExternalLink from '../common/SafeExternalLink';

const Footer = () => (
  <footer className="bg-white text-black/60 border-t border-gray-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
        <div className="space-y-6">
          <div className="flex items-center space-x-3 mb-6"><Logo height={21} className="text-black" /></div>
          <p className="text-sm font-light leading-relaxed">Kazira builds AI tools and products that help businesses work better.</p>
          <SafeExternalLink
            href={TWITTER_URL}
            className="w-10 h-10 border border-gray-200 inline-flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
            aria-label="Kazira.io on X"
          >
            <span aria-hidden="true" className="text-base font-semibold">𝕏</span>
          </SafeExternalLink>
        </div>

        <div>
          <h3 className="font-mono text-xs text-black uppercase tracking-widest mb-8">Kazira divisions</h3>
          <ul className="space-y-4 text-sm font-light">
            {DIVISION_LINKS.map((division) => (
              <li key={division.sectionId}>
                <Link to="/" state={{ scrollTo: division.sectionId }} className="hover:text-gold transition-colors">
                  {division.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs text-black uppercase tracking-widest mb-8">Products & initiatives</h3>
          <ul className="space-y-4 text-sm font-light">
            {VENTURES.map((venture) => (
              <li key={venture.name}>
                <SafeExternalLink
                  href={venture.href}
                  showIcon
                  iconClassName="inline w-3 h-3 ml-1"
                  className="hover:text-gold transition-colors"
                >
                  {venture.footerLabel}
                </SafeExternalLink>
              </li>
            ))}
            <li>
              <SafeExternalLink
                href={JOB_SCANNER_URL}
                showIcon
                iconClassName="inline w-3 h-3 ml-1"
                className="hover:text-gold transition-colors"
              >
                Job Disruption Scanner
              </SafeExternalLink>
            </li>
            <li>
              <SafeExternalLink href={KAARB_URL} className="hover:text-gold transition-colors">
                K-AARB <span className="text-black/35">(independent)</span>
              </SafeExternalLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs text-black uppercase tracking-widest mb-8">Company</h3>
          <ul className="space-y-4 text-sm font-light">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li>
              <SafeExternalLink href={JOTFORM_UPDATES_URL} className="hover:text-gold transition-colors">
                Get in touch
              </SafeExternalLink>
            </li>
            <li><Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-16 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono tracking-widest uppercase text-black/40">
        <p>&copy; {new Date().getFullYear()} Kazira.io. All rights reserved.</p>
        <p className="mt-4 md:mt-0">Built in Kenya</p>
      </div>
    </div>
  </footer>
);

export default Footer;
