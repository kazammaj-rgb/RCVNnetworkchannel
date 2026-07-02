import SiteShell from "@/components/site-shell";

export const metadata = {
    title: "Board Passers",
};

export default function BoardPassersPage() {
    return (
        <SiteShell>
            <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="rounded-[36px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Board Passers</p>
                    <h1 className="mt-4 text-4xl font-semibold text-white">Celebrating achievement and excellence</h1>
                    <p className="mt-4 text-lg leading-8 text-slate-400">Profiles of top qualifiers, success stories, and the paths they took to reach their goals.</p>
                </div>
            </section>
        </SiteShell>
    );
}
