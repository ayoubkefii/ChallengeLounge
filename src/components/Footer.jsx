import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import GoldDivider from './GoldDivider';
import { BUSINESS, NAV_LINKS } from '../data/info';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--gold)]/10" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo size={90} />
            <h3 className="font-display text-xl tracking-[0.2em] uppercase text-[var(--cream)]">
              {BUSINESS.name}
            </h3>
            <p className="text-[var(--silver)] text-sm leading-relaxed text-center md:text-left max-w-xs">
              {BUSINESS.tagline}. Une expérience gastronomique et lounge premium au cœur de Hammamet Nord.
            </p>
            <div className="flex gap-4 mt-2">
              {BUSINESS.socials.instagram !== '#' || true ? (
                <>
                  <a href={BUSINESS.socials.instagram} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a href={BUSINESS.socials.facebook} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href={BUSINESS.socials.tiktok} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--black)] transition-all">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13.2a8.16 8.16 0 005.58 2.17v-3.45a4.85 4.85 0 01-4-.23z"/></svg>
                  </a>
                </>
              ) : null}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="font-display text-lg tracking-[0.15em] uppercase text-[var(--gold)] mb-2">
              Navigation
            </h4>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-[var(--silver)] hover:text-[var(--gold)] transition-colors tracking-wider"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h4 className="font-display text-lg tracking-[0.15em] uppercase text-[var(--gold)] mb-2">
              Nous Trouver
            </h4>
            <p className="text-sm text-[var(--silver)]">{BUSINESS.address}</p>
            <a href={`tel:${BUSINESS.phone}`} className="text-sm text-[var(--silver)] hover:text-[var(--gold)] transition-colors">
              {BUSINESS.phone}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="text-sm text-[var(--silver)] hover:text-[var(--gold)] transition-colors">
              {BUSINESS.email}
            </a>
            <a
              href={BUSINESS.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold !py-2 !px-5 !text-[10px] mt-3"
            >
              Itinéraire
            </a>
          </div>
        </div>

        <div className="mt-14">
          <GoldDivider />
          <p className="text-center text-xs text-[var(--silver)]/50 mt-4 tracking-wider">
            &copy; {new Date().getFullYear()} {BUSINESS.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
