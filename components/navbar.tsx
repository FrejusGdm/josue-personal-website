"use client";

import { useState, useEffect } from "react";
import Link from "@/components/language/LocaleLink";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { Menu, X, Check } from "lucide-react";
import LanguageSwitcher from "@/components/language/LanguageSwitcher";
import { useLanguage } from "@/components/language/LanguageProvider";

const EMAIL = "josue@useecho.ai";

export default function Navbar() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { scrollY } = useScroll();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email", err);
    }
  };

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navLinks = [
    { name: t.nav.research, href: "/research" },
    { name: t.nav.projects, href: "/projects" },
    { name: t.nav.writing, href: "/writing" },
    { name: t.nav.gallery, href: "/gallery" },
  ];

  const RESUME_HREF = "/resume/Josue-Godeme-Resume-Engineering-Projects.pdf";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-nav border-b border-neutral-200/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Name */}
          <Link href="/" className="group">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="font-display text-xl tracking-tight"
            >
              Josue Godeme
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-sans text-neutral-700 hover:text-neutral-900 transition-colors rounded-lg hover:bg-neutral-100"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-sans text-neutral-700 hover:text-neutral-900 transition-colors rounded-lg hover:bg-neutral-100"
            >
              {t.nav.cv}
            </a>
            <LanguageSwitcher variant="default" />

            {/* CTA Button */}
            <button
              onClick={handleCopyEmail}
              className="ml-4 px-5 py-2 text-sm font-sans bg-primary text-primary-foreground rounded-lg hover:bg-neutral-800 transition-all duration-200 hover:scale-105 min-w-[120px]"
            >
              {copied ? (
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  {t.nav.copied}
                </span>
              ) : (
                t.nav.getInTouch
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-neutral-700 hover:text-neutral-900 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: isMobileMenuOpen ? "auto" : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-neutral-200"
      >
        <div className="px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-base font-sans text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-3 text-base font-sans text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            {t.nav.cv}
          </a>
          <div className="px-4 py-2">
            <LanguageSwitcher variant="default" />
          </div>
          <button
            onClick={() => {
              handleCopyEmail();
              setIsMobileMenuOpen(false);
            }}
            className="w-full px-4 py-3 text-center text-base font-sans bg-primary text-primary-foreground rounded-lg hover:bg-neutral-800 transition-colors"
          >
            {copied ? (
              <span className="inline-flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4" />
                {t.nav.copied}
              </span>
            ) : (
              t.nav.getInTouch
            )}
          </button>
        </div>
      </motion.div>
      {/* Copied Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-neutral-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg flex items-center gap-2 z-50 pointer-events-none"
          >
            <Check className="w-4 h-4 text-green-400" />
            {t.nav.emailCopied}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
