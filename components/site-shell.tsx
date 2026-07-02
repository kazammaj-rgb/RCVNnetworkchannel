"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, MoonStar, Search, SunMedium, Radio, ArrowRight } from "lucide-react";
import { useState } from "react";

const links = [
    { href: "/", label: "Home" },
    { href: "/education", label: "Education" },
    { href: "/festival", label: "Festival" },
    { href: "/top-stories", label: "Top Stories" },
    { href: "/board-passers", label: "Board Passers" },
    { href: "/sports", label: "Sports" },
    { href: "/pageants", label: "Pageants" },
    { href: "/contact", label: "Contact" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
    const [darkMode, setDarkMode] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className={darkMode ? "dark" : ""}>
            <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(41,182,246,0.18),_transparent_25%),radial-gradient(circle_at_80%_20%,_rgba(10,88,202,0.28),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#071b4a_45%,_#020617_100%)] text-slate-100">
                <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/30 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="rounded-full border border-cyan-400/40 bg-cyan-400/10 p-2 shadow-[0_0_20px_rgba(0,229,255,0.25)]">
                                <Radio className="h-5 w-5 text-cyan-300" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold tracking-[0.3em] text-cyan-200">RCVN</p>
                                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400">Entertainment Inc</p>
                            </div>
                        </Link>

                        <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
                            {links.map((link) => (
                                <Link key={link.href} href={link.href} className="transition hover:text-cyan-300">
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2">
                            <button className="rounded-full border border-white/15 bg-white/10 p-2.5 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300" aria-label="Search">
                                <Search className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => setDarkMode((value) => !value)}
                                className="rounded-full border border-white/15 bg-white/10 p-2.5 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
                                aria-label="Toggle dark mode"
                            >
                                {darkMode ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                            </button>
                            <button
                                onClick={() => setMobileMenuOpen((value) => !value)}
                                className="rounded-full border border-cyan-400/40 bg-cyan-400/10 p-2.5 text-cyan-200 lg:hidden"
                                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                                aria-expanded={mobileMenuOpen}
                            >
                                <Menu className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </header>

                <motion.div
                    initial={false}
                    animate={mobileMenuOpen ? { height: "auto", opacity: 1, y: 0 } : { height: 0, opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden border-b border-white/10 bg-slate-950/80 backdrop-blur-xl lg:hidden"
                >
                    <div className="px-4 py-4">
                        <nav className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-200">
                            {links.map((link) => (
                                <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 transition hover:border-cyan-400/40 hover:text-cyan-300">
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </motion.div>

                <main>{children}</main>

                <footer className="mt-16 border-t border-white/10 bg-slate-950/50 px-4 py-10 backdrop-blur-xl sm:px-6 lg:px-8">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-4">
                        <div>
                            <p className="text-lg font-semibold tracking-[0.25em] text-cyan-200">RCVN</p>
                            <p className="mt-3 text-sm leading-7 text-slate-400">Premium regional media, trusted voices, and dynamic digital storytelling for every household.</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200">Quick Links</h3>
                            <ul className="mt-4 space-y-2 text-sm text-slate-400">
                                <li><Link href="/about" className="transition hover:text-cyan-300">About</Link></li>
                                <li><Link href="/contact" className="transition hover:text-cyan-300">Contact</Link></li>
                                <li><Link href="/admin/login" className="transition hover:text-cyan-300">Admin</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200">Categories</h3>
                            <ul className="mt-4 space-y-2 text-sm text-slate-400">
                                <li>Education</li>
                                <li>Festival</li>
                                <li>Sports</li>
                                <li>Pageants</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200">Contact</h3>
                            <ul className="mt-4 space-y-2 text-sm text-slate-400">
                                <li>hello@rcvnnetwork.com</li>
                                <li>+63 912 345 6789</li>
                                <li>Region 2, Philippines</li>
                            </ul>
                        </div>
                    </div>
                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                        <p>© 2026 RCVN Network Channel Entertainment Inc. All rights reserved.</p>
                        <Link href="/about" className="inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200">
                            Explore the story <ArrowRight className="h-4 w-4" />
                        </Link>
                    </motion.div>
                </footer>
            </div>
        </div>
    );
}
