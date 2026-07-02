"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Radio, Sparkles } from "lucide-react";
import SiteShell from "@/components/site-shell";
import SectionHeading from "@/components/section-heading";
import NewsCard from "@/components/news-card";
import StatCounter from "@/components/stat-counter";
import { categories, featuredStory, latestNews, stats, videoHighlights } from "@/data/content";

const navPills = [
  { label: "Education", href: "/education", icon: "📘" },
  { label: "Festival", href: "/festival", icon: "🎉" },
  { label: "Top Stories", href: "/top-stories", icon: "📰" },
  { label: "Board Passers", href: "/board-passers", icon: "🎓" },
  { label: "National Top Notcher", href: "/national-top-notcher", icon: "🏅" },
  { label: "Sports News", href: "/sports", icon: "🏀" },
  { label: "Pageants", href: "/pageants", icon: "👑" },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="mx-auto flex max-w-7xl flex-col px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="rounded-[36px] border border-white/10 bg-slate-950/40 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.45)] backdrop-blur-2xl sm:p-10 lg:p-14">
          <div className="flex flex-wrap items-center gap-3 text-sm text-cyan-200">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-3 py-1">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" /> LIVE NOW
            </span>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1">Trusted regional digital media</span>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="text-center lg:text-left">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">RCVN NETWORK CHANNEL ENTERTAINMENT INC</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">Ikaw ang Bida sa Rehiyon Dos</h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">Your trusted regional digital media network delivering sharp stories, live updates, and premium coverage.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                {navPills.map((item) => (
                  <Link key={item.href} href={item.href} className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-100 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200">
                    <span>{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }} className="rounded-[30px] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/15 via-slate-900/60 to-blue-900/60 p-6 shadow-[0_15px_60px_rgba(0,229,255,0.15)]">
              <div className="flex items-center justify-between text-sm text-cyan-200">
                <div className="flex items-center gap-2"><Radio className="h-4 w-4" /> Featured Report</div>
                <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1">Breaking</span>
              </div>
              <img src={featuredStory.image} alt={featuredStory.title} className="mt-5 h-56 w-full rounded-[24px] object-cover" />
              <h2 className="mt-5 text-2xl font-semibold text-white">{featuredStory.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{featuredStory.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm text-slate-400">{featuredStory.category} • {featuredStory.date}</span>
                <Link href="/top-stories" className="inline-flex items-center gap-2 text-cyan-300">Read more <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-full border border-cyan-400/20 bg-slate-900/60 px-4 py-3 text-sm text-slate-300 backdrop-blur-xl">
          <div className="flex animate-[marquee_18s_linear_infinite] gap-8 whitespace-nowrap">
            <span>Breaking: Regional school leaders launch new literacy initiative.</span>
            <span>Festival week draws record crowds and cultural tourism.</span>
            <span>Live sports coverage continues into the evening.</span>
            <span>Board passers inspire a new wave of future professionals.</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Featured News" title="Latest headlines from the region" description="Premium reporting, sharp visuals, and a newsroom experience crafted for modern audiences." />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 p-4 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
            <img src={featuredStory.image} alt={featuredStory.title} className="h-72 w-full rounded-[24px] object-cover" />
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between text-sm text-cyan-300">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1">{featuredStory.category}</span>
                <span className="text-slate-400">{featuredStory.date}</span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold text-white">{featuredStory.title}</h3>
              <p className="mt-4 text-base leading-8 text-slate-400">{featuredStory.description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-slate-500">By {featuredStory.author}</span>
                <Link href="/top-stories" className="inline-flex items-center gap-2 text-cyan-300">Read More <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </motion.article>
          <div className="grid gap-6">
            {latestNews.slice(0, 2).map((item) => (
              <NewsCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Categories" title="Explore every side of the story" description="From education and sports to pageants and festivals, the network brings every angle into focus." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((item) => (
            <motion.div key={item.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6, scale: 1.01 }} className="rounded-[24px] border border-white/10 bg-white/10 p-6 shadow-[0_15px_45px_rgba(2,8,23,0.25)] backdrop-blur-xl">
              <div className="text-3xl">{item.icon}</div>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
              <Link href={`/${item.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-300">View stories <ArrowRight className="h-4 w-4" /></Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Video" title="Watch live and on demand" description="A premium video experience with breaking updates, features, and special reports." />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[32px] border border-cyan-400/20 bg-slate-900/70 p-4 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[24px]">
              <iframe className="aspect-video w-full" src="https://www.youtube.com/embed/ScMzIvxBSi4" title="Live broadcast" allowFullScreen />
            </div>
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-2 text-sm text-cyan-300"><Play className="h-4 w-4" /> Featured livestream</div>
              <h3 className="mt-3 text-2xl font-semibold text-white">Regional newsroom livestream</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">Follow the latest regional stories with live interviews, expert analysis, and on-the-ground reporting.</p>
            </div>
          </div>
          <div className="space-y-5">
            {videoHighlights.map((video) => (
              <motion.div key={video.title} initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-[24px] border border-white/10 bg-white/10 p-4 shadow-[0_15px_45px_rgba(2,8,23,0.25)] backdrop-blur-xl">
                <iframe className="aspect-video w-full rounded-[18px]" src={video.url} title={video.title} allowFullScreen />
                <h4 className="mt-4 text-lg font-semibold text-white">{video.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">About RCVN</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">A premium digital network for the region</h2>
            <p className="mt-4 text-base leading-8 text-slate-400">RCVN Network Channel Entertainment Inc. is a trusted regional media platform committed to compelling storytelling, public service, and community-centered journalism.</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-cyan-300">Learn more <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-400/15 to-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,8,23,0.35)] backdrop-blur-xl">
            <div className="flex items-center gap-3 text-cyan-300"><Sparkles className="h-5 w-5" /> Contact Us</div>
            <form className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Your Name" />
                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Email Address" />
              </div>
              <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Subject" />
              <textarea className="min-h-32 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" placeholder="Message" />
              <button className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20">Send message <ArrowRight className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
