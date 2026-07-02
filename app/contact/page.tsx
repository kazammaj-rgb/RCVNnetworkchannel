import SiteShell from "@/components/site-shell";

export const metadata = {
    title: "Contact",
};

export default function ContactPage() {
    return (
        <SiteShell>
            <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contact</p>
                        <h1 className="mt-4 text-4xl font-semibold text-white">Connect with RCVN</h1>
                        <p className="mt-4 text-base leading-8 text-slate-400">We welcome partnerships, story tips, and collaborations from communities and organizations across the region.</p>
                        <div className="mt-8 space-y-3 text-sm text-slate-400">
                            <p>📧 hello@rcvnnetwork.com</p>
                            <p>📞 +63 912 345 6789</p>
                            <p>📍 Region 2, Philippines</p>
                        </div>
                    </div>
                    <div className="rounded-[32px] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
                        <form className="grid gap-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Your Name" />
                                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Email Address" />
                            </div>
                            <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Subject" />
                            <textarea className="min-h-32 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Message" />
                            <button className="inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>
        </SiteShell>
    );
}
