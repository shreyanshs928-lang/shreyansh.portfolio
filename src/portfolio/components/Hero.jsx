import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { CursorContext } from '../../context/CursorContext';
import {
  ArrowDown,
  Download,
  Linkedin,
  Instagram,
  Mail,
  Camera,
  ArrowUpRight,
  Check
} from 'lucide-react';

// Behance custom SVG icon
const BehanceIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 10h1.5a2.5 2.5 0 0 0 0-5H9v5zm0 5h2a2.5 2.5 0 0 0 0-5H9v5z" />
    <path d="M20 12h-7a4.5 4.5 0 0 0 9 0h-2" />
    <line x1="14" y1="7" x2="19" y2="7" />
  </svg>
);

export const Hero = ({ heroData }) => {
  const { setMagneticElement, triggerHover, triggerDefault } = useContext(CursorContext);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const bio =
    heroData?.bioText ||
    "I design across UI/UX, motion, print, and social — blending an engineer's precision with a designer's instinct. Currently building creative systems and flight telemetry at IIT Bombay.";
  const resumeLink =
    heroData?.resumeLink ||
    'https://drive.google.com/file/d/1Bypb7F4N-a477yBw4Oqg_xZpxq0V0f_B/view?usp=sharing';
  const social = heroData?.socialLinks || {};
  const portrait = heroData?.portraitImage;
  const isCustomPhoto = portrait && !portrait.startsWith('svg:');

  const handleCopyEmail = (e) => {
    e.preventDefault();
    if (social.email) {
      navigator.clipboard.writeText(social.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-[#0F141E] text-[#F6F4EF]"
    >
      {/* Minimal Textured Background: subtle paper grain + calm ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 22%, rgba(31, 122, 140, 0.16), transparent 42%), radial-gradient(circle at 82% 75%, rgba(200, 90, 50, 0.14), transparent 46%), radial-gradient(rgba(246, 244, 239, 0.08) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 26px 26px'
        }}
      />

      <div className="container relative z-10">
        {/* Subtle Top Metadata Line (no box) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-10 mb-10 md:mb-14 border-b border-white/10"
        >
          <div className="flex items-start sm:items-center gap-2.5 text-[10px] sm:text-[11px] font-mono tracking-wider text-[#CBD2DE]">
            <span className="relative flex h-2 w-2 shrink-0 mt-1 sm:mt-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="leading-snug">AVAILABLE FOR SELECT PROJECTS &amp; SUMMER 2026 ROLES</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-[#9AA3B2]">
            <span>IIT BOMBAY</span>
            <span>·</span>
            <span>MUMBAI, INDIA</span>
            <span>·</span>
            <span className="text-[#F6F4EF]">CHEMICAL ENG. &apos;27</span>
          </div>
        </motion.div>

        {/* Open Minimal Hero — No Grid Boxes */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left: Cursive Name + Sleek Thin Intro + Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[58%] text-left"
          >
            <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#C85A32] mb-4">
              Multidisciplinary Designer &amp; Engineer
            </p>

            {/* Creative cursive font exclusively for the name */}
            <h1 className="cursive-name text-6xl sm:text-7xl md:text-8xl lg:text-[6.75rem] text-[#F6F4EF] leading-[0.95] select-none">
              Shreyansh <span className="text-[#E07A5F]">Singh</span>
            </h1>

            {/* Short, sleek thin intro */}
            <p className="body-sleek mt-7 max-w-xl text-base sm:text-lg text-[#CBD2DE] leading-relaxed font-light">
              {bio}
            </p>

            {/* Actions & Socials */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-heading font-semibold rounded-full bg-[#C85A32] text-white hover:bg-[#D96B43] hover:-translate-y-0.5 active:scale-[0.97] shadow-lg shadow-[#C85A32]/25 transition-all"
                onMouseEnter={(e) => {
                  setMagneticElement(e.currentTarget);
                  triggerHover('Explore');
                }}
                onMouseLeave={triggerDefault}
              >
                <span>Explore Selected Works</span>
                <ArrowDown size={14} />
              </a>

              {resumeLink && (
                <a
                  href={resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-heading font-semibold rounded-full border border-white/20 text-[#F6F4EF] hover:bg-white/10 hover:-translate-y-0.5 active:scale-[0.97] transition-all"
                  onMouseEnter={(e) => {
                    setMagneticElement(e.currentTarget);
                    triggerHover('Resume');
                  }}
                  onMouseLeave={triggerDefault}
                >
                  <Download size={14} />
                  <span>Resume</span>
                </a>
              )}

              <div className="flex items-center gap-2 sm:pl-2">
                {social.behance && (
                  <a
                    href={social.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#CBD2DE] hover:text-white hover:border-[#C85A32] hover:bg-white/5 transition-all"
                    aria-label="Behance"
                    onMouseEnter={(e) => {
                      setMagneticElement(e.currentTarget);
                      triggerHover('Behance');
                    }}
                    onMouseLeave={triggerDefault}
                  >
                    <BehanceIcon size={16} />
                  </a>
                )}
                {social.linkedin && (
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#CBD2DE] hover:text-white hover:border-[#C85A32] hover:bg-white/5 transition-all"
                    aria-label="LinkedIn"
                    onMouseEnter={(e) => {
                      setMagneticElement(e.currentTarget);
                      triggerHover('LinkedIn');
                    }}
                    onMouseLeave={triggerDefault}
                  >
                    <Linkedin size={16} />
                  </a>
                )}
                {social.instagram && (
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#CBD2DE] hover:text-white hover:border-[#C85A32] hover:bg-white/5 transition-all"
                    aria-label="Instagram"
                    onMouseEnter={(e) => {
                      setMagneticElement(e.currentTarget);
                      triggerHover('Instagram');
                    }}
                    onMouseLeave={triggerDefault}
                  >
                    <Instagram size={16} />
                  </a>
                )}
                {social.email && (
                  <button
                    onClick={handleCopyEmail}
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#CBD2DE] hover:text-white hover:border-[#1F7A8C] hover:bg-white/5 transition-all"
                    aria-label="Copy Email"
                    title="Click to copy email"
                    onMouseEnter={(e) => {
                      setMagneticElement(e.currentTarget);
                      triggerHover(copiedEmail ? 'Copied!' : 'Copy Email');
                    }}
                    onMouseLeave={triggerDefault}
                  >
                    {copiedEmail ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <Mail size={16} />
                    )}
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Minimal Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px] shrink-0"
          >
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-white/15 bg-white/[0.04] backdrop-blur-sm group shadow-2xl shadow-black/40">
              {isCustomPhoto ? (
                <img
                  src={portrait}
                  alt="Shreyansh Singh"
                  className="w-full h-full object-cover grayscale contrast-[1.06] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-full border border-white/20 bg-white/5 flex items-center justify-center mb-5 text-[#CBD2DE] group-hover:scale-105 group-hover:border-[#C85A32]/70 transition-all duration-300">
                    <Camera size={26} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-heading font-semibold text-[#F6F4EF] tracking-tight">
                    Portrait Placeholder
                  </p>
                  <p className="text-xs font-mono text-[#9AA3B2] mt-1.5">4 : 5 RATIO</p>
                  <a
                    href="/admin/dashboard"
                    className="mt-6 inline-flex items-center gap-1 text-xs font-mono text-[#E07A5F] hover:text-[#F6F4EF] transition-colors"
                  >
                    <span>Upload photo</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              )}

              {isCustomPhoto && (
                <a
                  href="/admin/dashboard"
                  className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-[#0F141E]/85 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#F6F4EF] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5"
                  title="Update photo in Admin Console"
                >
                  <Camera size={12} className="text-[#E07A5F]" />
                  <span>Update</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
