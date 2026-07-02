"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { NewsItem } from "@/types/news";
import { ArrowRight } from "lucide-react";

export default function NewsCard({ item }: { item: NewsItem }) {
    return (
        <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8, scale: 1.01 }} className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/70 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
            <img src={item.image} alt={item.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="p-6">
                <div className="flex items-center justify-between text-sm text-cyan-300">
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1">{item.category}</span>
                    <span className="text-slate-400">{item.date}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                    <span>By {item.author}</span>
                    <Link href="/top-stories" className="inline-flex items-center gap-2 text-cyan-300 transition group-hover:gap-3">
                        Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </motion.article>
    );
}
