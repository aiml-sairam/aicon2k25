import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const headerVariants = {
  hidden: { y: -24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const itemVariants = {
  hidden: { y: -10, opacity: 0 },
  visible: (i = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.08 * i },
  }),
};

// Mobile menu animations
const mobileMenu = {
  hidden: { opacity: 0, y: -10, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: "easeOut", when: "beforeChildren", staggerChildren: 0.06 },
  },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18, ease: "easeIn" } },
};

const mobileItem = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } },
};

export default function Header({ profile }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none font-poppins"
      initial="hidden"
      animate="visible"
      variants={headerVariants}
    >
      {/* Left: Logo (hidden on small screens) */}
      <motion.div
        className="pointer-events-auto absolute top-5 left-10 hidden md:block"
        variants={itemVariants}
        custom={0}
      >
        <Link to="/" aria-label="AICON-2025 Home">
          <img src="/aicon.webp" alt="AICON'25 Logo" className="h-10 w-auto select-none" />
        </Link>
      </motion.div>

      {/* Right: Desktop Nav (hidden on mobile) */}
      <nav className="pointer-events-auto absolute top-5 right-20 font-poppins hidden md:block">
        <ul className="flex items-center gap-2 rounded-full pl-5 pr-2 py-2">
          <motion.li variants={itemVariants} custom={1}>
            <Link
              to="/"
              className={`px-4 py-2 rounded-full text-sm transition flex items-center ${
                location.pathname === '/' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Home"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.5523 5.44772 21 6 21H9M19 10L21 12M19 10V20C19 20.5523 18.5523 21 18 21H15M9 21C9.55228 21 10 20.5523 10 20V16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V20C14 20.5523 14.4477 21 15 21M9 21H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.li>
          {[
            { label: "About", path: "/about" },
            { label: "Events", path: "/events" },
            { label: "Contact", path: "/contact" }
          ].map((item, i) => (
            <motion.li key={item.label} variants={itemVariants} custom={i + 2}>
              <Link
                to={item.path}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  location.pathname === item.path 
                    ? 'bg-white/20 text-white' 
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            </motion.li>
          ))}
          <motion.li variants={itemVariants} custom={5}>
            <a
              href="/brochure.pdf"
              download="AICON-2025-Brochure.pdf"
              className="px-5 py-2 rounded-full text-sm font-medium bg-[#FF0000] text-black hover:bg-red-400"
            >
              Download Brochure
            </a>
          </motion.li>
        </ul>
      </nav>

      {/* Optional profile avatar (desktop only so it doesn't clash with hamburger) */}
      {profile?.img && (
        <motion.div
          className="pointer-events-auto absolute top-4 right-4 hidden md:block"
          variants={itemVariants}
          custom={5}
        >
          <img
            src={profile.img}
            alt={profile.name ?? "Profile"}
            className="h-10 w-10 rounded-md object-cover ring-1 ring-white/30"
          />
        </motion.div>
      )}

      {/* Mobile: Hamburger Button (only on small screens) */}
      <div className="pointer-events-auto absolute top-4 right-4 md:hidden">
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="p-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white"
        >
          {/* Hamburger / Close icons */}
          {!open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile: Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            className="pointer-events-auto md:hidden absolute top-14 right-4 left-4 z-50"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenu}
          >
            <motion.ul
              className="rounded-2xl border border-white/15 bg-black/70 backdrop-blur-md shadow-xl overflow-hidden"
            >
              <motion.li variants={mobileItem}>
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className={`block px-5 py-3 text-sm transition flex items-center gap-2 ${
                    location.pathname === '/' 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.5523 5.44772 21 6 21H9M19 10L21 12M19 10V20C19 20.5523 18.5523 21 18 21H15M9 21C9.55228 21 10 20.5523 10 20V16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V20C14 20.5523 14.4477 21 15 21M9 21H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Home
                </Link>
              </motion.li>
              {[
                { label: "About", to: "/about" },
                { label: "Events", to: "/events" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <motion.li key={item.to} variants={mobileItem}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`block px-5 py-3 text-sm transition ${
                      location.pathname === item.to 
                        ? 'bg-white/20 text-white' 
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}

              {/* Divider */}
              <div className="h-px bg-white/10" />

              <motion.li variants={mobileItem} className="p-3">
                <a
                  href="/brochure.pdf"
                  download="AICON-2025-Brochure.pdf"
                  className="block w-full text-center px-5 py-2 rounded-full text-sm font-medium bg-[#FF0000] text-black hover:bg-red-400"
                  onClick={() => setOpen(false)}
                >
                  Download Brochure
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
