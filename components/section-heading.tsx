"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
    return (
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{eyebrow}</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
            <p className="mt-3 max-w-2xl text-base leading-8 text-slate-400">{description}</p>
        </motion.div>
    );
}
