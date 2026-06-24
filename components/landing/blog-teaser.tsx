"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { BLOG_POSTS, CATEGORY_COLOR, t } from "./constants";

export default function BlogTeaser() {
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
          <motion.a
            href="/#blog"
            whileHover={{ x: 4 }}
            className="shrink-0 flex items-center gap-2 text-sm font-semibold group"
            style={{ color: t.signal }}
          >
            Read all stories
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, i) => {
            const tagColor = CATEGORY_COLOR[post.category] || t.signal;
            return (
              <motion.a
                key={post.title}
                href="/#blog"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 relative"
                style={{ background: t.inkRaised, border: `1px solid ${t.lineOnInk}` }}
              >
                {/* Top gradient accent bar */}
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
                      {post.tag}
                    </span>
                    <span className="text-xs font-medium" style={{ color: t.fog }}>
                      {post.readTime} read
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
                    <span className="text-base">{post.flag}</span>
                    <span className="text-xs font-semibold" style={{ color: t.fog }}>
                      {post.author}
                    </span>
                    <ChevronRight
                      size={13}
                      className="ml-auto transition-all duration-300 group-hover:translate-x-1"
                      style={{ color: t.signal }}
                    />
                  </div>
                </div>

                {/* Hover border glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ border: `1px solid ${tagColor}25` }}
                />
              </motion.a>
            );
          })}
        </div>

        {/* Write CTA banner */}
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
          {/* Background pattern */}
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
              Share your experience moving to Germany for work. Help the next person who's where you were.
            </p>
          </div>
          <motion.a
            href="/#blog"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative z-10 shrink-0 flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold"
            style={{ background: t.signal, color: t.prose }}
          >
            <BookOpen size={15} />
            Write your story
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
