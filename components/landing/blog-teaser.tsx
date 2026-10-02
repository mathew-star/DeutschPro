"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { CATEGORY_COLOR, t } from "./constants";
import type { CategoryKey } from "@/lib/design/tokens";

export type BlogTeaserPost = {
  slug: string;
  title: string;
  excerpt: string;
  authorName: string;
  professionTag: string;
  readTimeMinutes: number;
  category: CategoryKey;
};

const FALLBACK_POSTS: BlogTeaserPost[] = [
  {
    slug: "",
    title: "How I learned enough German to survive my first week as a nurse in Berlin",
    excerpt:
      "I arrived with A2 on paper and panicked on day one. Here's what actually helped on the ward.",
    authorName: "Priya M.",
    professionTag: "Nurse",
    readTimeMinutes: 6,
    category: "healthcare",
  },
  {
    slug: "",
    title: "The 20 electrical terms I memorised before my German apprenticeship",
    excerpt:
      "My Meister didn't care about my textbook German. He cared whether I knew Werkzeug and Sicherung.",
    authorName: "Marco R.",
    professionTag: "Electrician",
    readTimeMinutes: 5,
    category: "trades",
  },
  {
    slug: "",
    title: "My B2 exam story — what worked and what didn't",
    excerpt:
      "Three attempts, two failures, one pass. The difference wasn't more grammar — it was better listening practice.",
    authorName: "Ana K.",
    professionTag: "General",
    readTimeMinutes: 8,
    category: "other",
  },
];

export default function BlogTeaser({ posts = [] }: { posts?: BlogTeaserPost[] }) {
  const cards = posts.length > 0 ? posts.slice(0, 3) : FALLBACK_POSTS;

  return (
    <section id="blog" className="py-28 px-5 sm:px-8" style={{ background: t.ink }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-14"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] mb-4 font-semibold" style={{ color: t.signal }}>
              Community stories
            </p>
            <h2
              className="font-extrabold leading-tight"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3rem)",
                color: t.prose,
                fontFamily: "var(--font-unbounded), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Written by people<br />
              <span style={{ color: t.signal }}>who did it.</span>
            </h2>
          </div>
          <motion.div whileHover={{ x: 4 }}>
            <Link
              href="/blog"
              className="shrink-0 flex items-center gap-2 text-sm font-semibold group"
              style={{ color: t.signal }}
            >
              Read all stories
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((post, i) => {
            const tagColor = CATEGORY_COLOR[post.category] || t.signal;
            const href = post.slug ? `/blog/${post.slug}` : "/blog";
            return (
              <motion.div
                key={post.slug || post.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={href}
                  className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 relative h-full"
                  style={{ background: t.inkRaised, border: `1px solid ${t.lineOnInk}` }}
                >
                  <div
                    className="h-1 w-full"
                    style={{
                      background: `linear-gradient(90deg, ${tagColor}60, ${tagColor}20)`,
                    }}
                  />

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className="px-3 py-1 rounded-lg text-[11px] font-bold"
                        style={{
                          background: `${tagColor}15`,
                          color: tagColor,
                          border: `1px solid ${tagColor}25`,
                        }}
                      >
                        {post.professionTag || "General"}
                      </span>
                      <span className="text-xs font-medium" style={{ color: t.fog }}>
                        {post.readTimeMinutes} min read
                      </span>
                    </div>

                    <h3
                      className="font-bold text-[15px] leading-snug mb-3 transition-colors duration-300"
                      style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
                    >
                      {post.title}
                    </h3>

                    <p className="text-xs leading-relaxed mb-6 flex-1" style={{ color: t.fog }}>
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-2 mt-auto pt-4" style={{ borderTop: `1px solid ${t.lineOnInk}` }}>
                      <span className="text-xs font-semibold" style={{ color: t.fog }}>
                        {post.authorName}
                      </span>
                      <ChevronRight
                        size={13}
                        className="ml-auto transition-all duration-300 group-hover:translate-x-1"
                        style={{ color: t.signal }}
                      />
                    </div>
                  </div>

                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ border: `1px solid ${tagColor}25` }}
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${t.signal}08, ${t.signal}04)`,
            border: `1px solid ${t.signal}15`,
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(${t.signal} 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10">
            <h3 className="font-bold text-lg mb-1" style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}>
              Have your own story?
            </h3>
            <p className="text-sm" style={{ color: t.fog }}>
              Share your experience moving to Germany for work. Help the next person who&apos;s where you were.
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/blog/write"
              className="relative z-10 shrink-0 flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold"
              style={{ background: t.signal, color: t.prose }}
            >
              <BookOpen size={15} />
              Write your story
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
