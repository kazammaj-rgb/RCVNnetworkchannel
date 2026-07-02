"use client";

import { motion } from "framer-motion";

export default function StatCounter({ value, label }: { value: string; label: string }) {
    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="rounded-[24px] border border-white/10 bg-white/10 p-6 text-center shadow-[0_15px_45px_rgba(2,8,23,0.25)] backdrop-blur-xl">
            <p className="text-4xl font-semibold text-cyan-300">{value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-300">{label}</p>
        </motion.div>
    );
}
