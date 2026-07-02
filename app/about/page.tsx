import Link from "next/link";
import SiteShell from "@/components/site-shell";

export const metadata = {
    title: "About",
};

export default function AboutPage() {
    return (
        <SiteShell>
            <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="rounded-[36px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl sm:p-10">
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">About</p>
                    <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">RCVN Network Channel Entertainment Inc.</h1>
                    <p className="mt-6 text-lg leading-8 text-slate-400">A premium regional media network that blends journalism, entertainment, and community storytelling into one trusted experience.</p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[24px] border border-white/10 bg-white/10 p-6">
                            <h2 className="text-xl font-semibold text-white">Mission</h2>
                            <p className="mt-3 text-sm leading-7 text-slate-400">To inform, inspire, and amplify voices from the region with integrity and style.</p>
                        </div>
                        <div className="rounded-[24px] border border-white/10 bg-white/10 p-6">
                            <h2 className="text-xl font-semibold text-white">Vision</h2>
                            <p className="mt-3 text-sm leading-7 text-slate-400">To become the most trusted and dynamic digital media destination in the region.</p>
                        </div>
                    </div>
                    <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-cyan-300">Contact the team</Link>
                </div>
            </section>
        </SiteShell>
    );
}
