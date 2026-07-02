"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginForm() {
    const router = useRouter();
    const [form, setForm] = useState({ email: "admin@rcvnnetwork.com", password: "password123" });
    const [status, setStatus] = useState("Use admin@rcvnnetwork.com with password123");

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        if (response.ok) {
            router.push("/admin/dashboard");
            return;
        }

        setStatus("Login failed. Try admin@rcvnnetwork.com / password123");
    };

    return (
        <div className="rounded-[36px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Admin</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Secure dashboard access</h1>
            <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
                <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Email" />
                <input value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Password" type="password" />
                <button className="inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200">Login</button>
            </form>
            <p className="mt-4 text-sm text-slate-400">{status}</p>
        </div>
    );
}
