"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Film, Layers3, Users, PlusCircle, Trash2, RefreshCw } from "lucide-react";
import type { NewsItem } from "@/types/news";

interface DashboardStats {
    articles: number;
    categories: number;
    videos: number;
    users: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [news, setNews] = useState<NewsItem[]>([]);
    const [form, setForm] = useState({ title: "", description: "", category: "", author: "", image: "" });

    const loadData = async () => {
        const [statsRes, newsRes] = await Promise.all([fetch("/api/dashboard/stats"), fetch("/api/news")]);
        setStats(await statsRes.json());
        setNews(await newsRes.json());
    };

    useEffect(() => {
        void loadData();
    }, []);

    const cards = useMemo(
        () => [
            { label: "Articles", value: stats?.articles ?? 0, icon: FileText },
            { label: "Categories", value: stats?.categories ?? 0, icon: Layers3 },
            { label: "Videos", value: stats?.videos ?? 0, icon: Film },
            { label: "Users", value: stats?.users ?? 0, icon: Users },
        ],
        [stats],
    );

    const createArticle = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!form.title || !form.description || !form.category || !form.author) return;
        await fetch("/api/news", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
        setForm({ title: "", description: "", category: "", author: "", image: "" });
        await loadData();
    };

    const removeArticle = async (title: string) => {
        await fetch(`/api/news?id=${encodeURIComponent(title)}`, { method: "DELETE" });
        await loadData();
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Admin dashboard</p>
                    <h1 className="mt-2 text-3xl font-semibold text-white">Content management console</h1>
                </div>
                <button onClick={() => void loadData()} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm text-cyan-200">
                    <RefreshCw className="h-4 w-4" /> Refresh
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <motion.div key={card.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5 shadow-[0_15px_45px_rgba(2,8,23,0.25)] backdrop-blur-xl">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-slate-400">{card.label}</p>
                                <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 p-2 text-cyan-300"><Icon className="h-4 w-4" /></div>
                            </div>
                            <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-[0_15px_45px_rgba(2,8,23,0.25)] backdrop-blur-xl">
                    <div className="flex items-center gap-2 text-cyan-300"><PlusCircle className="h-5 w-5" /> Create article</div>
                    <form onSubmit={createArticle} className="mt-6 grid gap-4">
                        <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Title" />
                        <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="min-h-28 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Description" />
                        <input value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Category" />
                        <input value={form.author} onChange={(event) => setForm({ ...form, author: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Author" />
                        <input value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Image URL" />
                        <button className="inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200">Publish article</button>
                    </form>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-[0_15px_45px_rgba(2,8,23,0.25)] backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-white">Latest articles</h2>
                        <span className="text-sm text-slate-400">Live from API</span>
                    </div>
                    <div className="mt-6 space-y-4">
                        {news.map((item) => (
                            <div key={item.title} className="rounded-[20px] border border-white/10 bg-slate-950/60 p-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold text-white">{item.title}</p>
                                        <p className="mt-2 text-sm leading-7 text-slate-400">{item.description}</p>
                                    </div>
                                    <button onClick={() => void removeArticle(item.title)} className="rounded-full border border-red-400/20 bg-red-400/10 p-2 text-red-300"><Trash2 className="h-4 w-4" /></button>
                                </div>
                                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-cyan-300">{item.category}</span>
                                    <span>By {item.author}</span>
                                    <span>{item.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
