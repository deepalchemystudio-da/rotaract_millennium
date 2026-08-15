"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  Eye,
  Search,
  ArrowLeft,
  X,
  Share2,
  Calendar,
  Sparkles,
  Check,
  BookOpen,
  Filter,
  ExternalLink
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";

interface Bulletin {
  id: string;
  month: string;
  year: string;
  title: string;
  subtitle: string;
  file: string;
  size: string;
  pages: number;
  highlight: string;
  publishedDate: string;
}

const BULLETINS: Bulletin[] = [
  {
    id: "december-2025",
    month: "December",
    year: "2025",
    title: "MILLE'TIN — December Edition",
    subtitle: "Year-End Grand Review & Winter Fellowship",
    file: "/gallery/MILLE'TIN - December.pdf",
    size: "13.8 MB",
    pages: 24,
    highlight: "Comprehensive review of 2026 achievements, Silver Jubilee celebrations, and winter youth initiatives.",
    publishedDate: "December 2025",
  },
  {
    id: "november-2025",
    month: "November",
    year: "2025",
    title: "MILLE'TIN — November Edition",
    subtitle: "Community & Youth Impact Special",
    file: "/gallery/MILLE'TIN - November.pdf",
    size: "17.2 MB",
    pages: 28,
    highlight: "Spotlight on community service projects, vocational excellence awards, and inter-club sports events.",
    publishedDate: "November 2025",
  },
  {
    id: "october-2025",
    month: "October",
    year: "2025",
    title: "MILLE'TIN — October Edition",
    subtitle: "Career Guidance & Leadership Conclave",
    file: "/gallery/MILLE'TIN - October.pdf",
    size: "9.3 MB",
    pages: 18,
    highlight: "Features the Career Guidance Seminar, professional development workshops, and youth mentoring.",
    publishedDate: "October 2025",
  },
  {
    id: "september-2025",
    month: "September",
    year: "2025",
    title: "MILLE'TIN — September Edition",
    subtitle: "Healthcare & Mega Medical Camp Digest",
    file: "/gallery/MILLE'TIN - September.pdf",
    size: "9.2 MB",
    pages: 16,
    highlight: "Detailed coverage of Project Sanjeevani health camps, blood donation drives, and medical relief.",
    publishedDate: "September 2025",
  },
  {
    id: "august-2025",
    month: "August",
    year: "2025",
    title: "MILLE'TIN — August Edition",
    subtitle: "Green Canopy & Freedom Service Month",
    file: "/gallery/MILLE'TIN - August.pdf",
    size: "6.3 MB",
    pages: 14,
    highlight: "Environmental sustainability initiatives, tree planting under Green Canopy, and Independence Day events.",
    publishedDate: "August 2025",
  },
  {
    id: "july-2025",
    month: "July",
    year: "2025",
    title: "MILLE'TIN — July Edition",
    subtitle: "Installation & New Rotaract Year Inaugural",
    file: "/gallery/MILLE'TIN - July.pdf",
    size: "6.0 MB",
    pages: 12,
    highlight: "Official installation of the 2026-27 Board, President & Executive message, and annual roadmap.",
    publishedDate: "July 2025",
  },
];

export default function BulletinsPage() {
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("All");
  const [selectedBulletin, setSelectedBulletin] = useState<Bulletin | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const months = ["All", "December", "November", "October", "September", "August", "July"];

  const handleShare = async (bulletin: Bulletin) => {
    const fullUrl = `${window.location.origin}${bulletin.file}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: bulletin.title,
          text: `Check out ${bulletin.title} of Rotaract Millennium!`,
          url: fullUrl,
        });
        return;
      } catch (err) {
        console.log("Share cancelled or failed.", err);
      }
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(fullUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = fullUrl;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedId(bulletin.id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const filteredBulletins = BULLETINS.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      b.highlight.toLowerCase().includes(search.toLowerCase());
    const matchesMonth = selectedMonth === "All" || b.month === selectedMonth;
    return matchesSearch && matchesMonth;
  }).sort((a, b) => {
    const monthOrder = ["July", "August", "September", "October", "November", "December"];
    const indexA = monthOrder.indexOf(a.month);
    const indexB = monthOrder.indexOf(b.month);
    return sortOrder === "newest" ? indexB - indexA : indexA - indexB;
  });

  return (
    <div className="min-h-screen bg-millennium-dark text-white relative overflow-x-hidden">
      <Navbar />

      {/* Header Banner */}
      <section className="relative pt-28 md:pt-36 pb-8 md:pb-20 overflow-hidden bg-gradient-to-b from-[#071a3d] via-[#050f26] to-millennium-dark">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-millennium-accent/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs md:text-sm text-white/60 hover:text-millennium-accent transition-colors glass px-3.5 py-1.5 md:px-4 md:py-2 rounded-full"
            >
              <ArrowLeft size={14} className="md:w-4 md:h-4" /> Back to Home
            </Link>
            <span className="px-3 py-1 rounded-full text-[11px] md:text-xs font-semibold text-millennium-accent bg-millennium-accent/10 border border-millennium-accent/20">
              Official Monthly Gazette
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-3xl md:text-6xl font-bold leading-tight mb-2 md:mb-4">
              The <span className="text-gradient-gold">MILLE'TIN</span> Archives
            </h1>
            <p className="text-white/70 text-xs sm:text-base md:text-xl leading-relaxed">
              Explore official monthly publications, event recaps, leader messages, and community impact reports of the Rotaract Club of Coimbatore Millennium.
            </p>
          </motion.div>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-4 mt-6 md:mt-12">
            <div className="glass p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/10">
              <div className="text-[10px] md:text-xs text-white/50 mb-0.5 md:mb-1">Total Editions</div>
              <div className="text-base sm:text-xl md:text-2xl font-bold text-millennium-accent">6 Bulletins</div>
            </div>
            <div className="glass p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/10">
              <div className="text-[10px] md:text-xs text-white/50 mb-0.5 md:mb-1">Latest Issue</div>
              <div className="text-base sm:text-xl md:text-2xl font-bold text-white">December 2025</div>
            </div>
            <div className="glass p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/10">
              <div className="text-[10px] md:text-xs text-white/50 mb-0.5 md:mb-1">Format</div>
              <div className="text-base sm:text-xl md:text-2xl font-bold text-white">High-Res PDF</div>
            </div>
            <div className="glass p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/10">
              <div className="text-[10px] md:text-xs text-white/50 mb-0.5 md:mb-1">Access</div>
              <div className="text-base sm:text-xl md:text-2xl font-bold text-green-400">Free Download</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Bulletins Showcase */}
      <section className="py-8 md:py-12 pb-24 md:pb-32 relative">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Controls: Search, Month Pills & Sorting */}
          <div className="flex flex-col md:flex-row gap-3 md:gap-6 md:items-center justify-between mb-6 md:mb-12">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input
                type="text"
                placeholder="Search bulletins..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-xs md:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-millennium-accent transition-colors"
              />
            </div>

            {/* Month Filter Pills */}
            <div className="flex gap-1.5 md:gap-2 overflow-x-auto hide-scrollbar py-1">
              {months.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMonth(m)}
                  className={cn(
                    "px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all",
                    selectedMonth === m
                      ? "bg-millennium-accent text-millennium-dark shadow-[0_0_15px_rgba(255,209,102,0.4)]"
                      : "bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/5"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Sorting toggle */}
            <button
              onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
              className="flex items-center gap-2 text-xs font-semibold glass px-3.5 py-2 rounded-full text-white/80 hover:text-white transition-colors border border-white/10 self-start md:self-auto"
            >
              <Filter size={13} className="text-millennium-accent" />
              <span>Sort: {sortOrder === "newest" ? "Newest First" : "Oldest First"}</span>
            </button>
          </div>

          {/* Grid of Bulletins */}
          {filteredBulletins.length === 0 ? (
            <div className="text-center py-16 md:py-24 glass rounded-2xl md:rounded-3xl border border-white/10">
              <BookOpen size={40} className="mx-auto text-white/30 mb-3" />
              <h3 className="text-lg md:text-xl font-bold mb-2">No Bulletins Found</h3>
              <p className="text-white/50 text-xs md:text-sm max-w-md mx-auto px-4">
                No bulletin matches your search query. Try clearing the filter or searching for another month.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {filteredBulletins.map((bulletin, idx) => (
                <motion.div
                  key={bulletin.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 border border-white/10 hover:border-millennium-accent/50 transition-all duration-300 flex flex-col justify-between group hover:shadow-[0_0_30px_rgba(255,209,102,0.15)] relative overflow-hidden"
                >
                  {/* Decorative Header Accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-millennium-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div>
                    {/* Top Meta Badges */}
                    <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3 md:mb-4">
                      <span className="px-2.5 py-0.5 md:px-3 md:py-1 rounded-full text-[11px] md:text-xs font-bold bg-millennium-accent/20 text-millennium-accent border border-millennium-accent/30">
                        {bulletin.month} {bulletin.year}
                      </span>
                      <span className="text-[11px] md:text-xs text-white/40 font-mono">
                        {bulletin.size}
                      </span>
                    </div>

                    {/* PDF Card Illustration */}
                    <div
                      onClick={() => setSelectedBulletin(bulletin)}
                      className="relative h-28 sm:h-36 md:h-44 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#0c1a32] to-[#050f26] border border-white/10 flex flex-col items-center justify-center p-3 sm:p-4 md:p-6 mb-3 sm:mb-4 md:mb-5 cursor-pointer group/card overflow-hidden"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-millennium-accent/10 border border-millennium-accent/30 flex items-center justify-center text-millennium-accent mb-2 md:mb-3 group-hover/card:scale-110 transition-transform">
                        <FileText size={20} className="md:w-7 md:h-7" />
                      </div>
                      <h4 className="font-bold text-xs sm:text-sm md:text-base text-center text-white group-hover/card:text-millennium-accent transition-colors line-clamp-1">
                        {bulletin.title}
                      </h4>
                      <p className="text-[10px] sm:text-xs text-white/50 text-center line-clamp-1 mt-0.5">
                        {bulletin.subtitle}
                      </p>

                      {/* Read Overlay Tag */}
                      <div className="absolute inset-0 bg-millennium-dark/80 backdrop-blur-sm opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center gap-2 text-millennium-accent font-semibold text-xs sm:text-sm">
                        <Eye size={16} /> Preview PDF
                      </div>
                    </div>

                    {/* Description Highlight */}
                    <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-3 sm:mb-4 md:mb-6 line-clamp-2">
                      {bulletin.highlight}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 md:pt-4 border-t border-white/10 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedBulletin(bulletin)}
                      className="flex-1 py-2 md:py-2.5 rounded-full bg-millennium-accent text-millennium-dark font-bold text-xs hover:scale-[1.02] transition-transform flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(255,209,102,0.3)]"
                    >
                      <Eye size={13} /> Read Online
                    </button>
                    <a
                      href={bulletin.file}
                      download
                      className="p-2 md:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10"
                      title="Download PDF"
                    >
                      <Download size={14} className="md:w-4 md:h-4" />
                    </a>
                    <button
                      onClick={() => handleShare(bulletin)}
                      className="p-2 md:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10"
                      title="Share Bulletin"
                    >
                      {copiedId === bulletin.id ? <Check size={14} className="text-green-400" /> : <Share2 size={14} className="md:w-4 md:h-4" />}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PDF Reader Modal */}
      <AnimatePresence>
        {selectedBulletin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full h-[90vh] max-w-5xl bg-[#09152b] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="p-4 md:p-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-millennium-accent/20 border border-millennium-accent/40 flex items-center justify-center text-millennium-accent">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base md:text-lg leading-tight">
                      {selectedBulletin.title}
                    </h3>
                    <p className="text-xs text-white/50">{selectedBulletin.subtitle} • {selectedBulletin.size}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={selectedBulletin.file}
                    download
                    className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-millennium-accent text-millennium-dark font-semibold text-xs hover:scale-105 transition-transform"
                  >
                    <Download size={14} /> Download PDF
                  </a>
                  <a
                    href={selectedBulletin.file}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full glass text-white/70 hover:text-white"
                    title="Open in new tab"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <button
                    onClick={() => setSelectedBulletin(null)}
                    className="p-2 rounded-full glass text-white/50 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* PDF Viewer Embed */}
              <div className="flex-1 bg-black/60 relative overflow-hidden">
                <iframe
                  src={`${selectedBulletin.file}#toolbar=1`}
                  className="w-full h-full border-none"
                  title={selectedBulletin.title}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
