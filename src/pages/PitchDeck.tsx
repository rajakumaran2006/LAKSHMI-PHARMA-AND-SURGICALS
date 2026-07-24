import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

export const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        setCurrentSlide((prev) => Math.min(prev + 1, 3));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Features list rewritten for a medical equipment & surgical supplies e-commerce platform
  const features = [
    {
      num: "01",
      title: "Rx & License Verification",
      desc: "Upload queue for clinical credentials, business licenses, or prescriptions on restricted surgical & diagnostic gear.",
    },
    {
      num: "02",
      title: "Smart Cart & Wishlist",
      desc: "Persistent cart synced across sessions paired with a B2B favorite list for recurring diagnostic consumables.",
    },
    {
      num: "03",
      title: "Shipping & Order Alerts",
      desc: "Automated Email & SMS notifications sending carrier tracking links and invoice dispatch confirmations.",
    },
    {
      num: "04",
      title: "Consumable Subscriptions",
      desc: "Automated recurring shipments (e.g. 30-day cycles) for clinic consumables like sterile packs and testing strips.",
    },
    {
      num: "05",
      title: "Equipment Categorization",
      desc: "Autocomplete search with filters separating wellness support braces (OTC) from professional surgical tools.",
    },
    {
      num: "06",
      title: "Client Profile Portal",
      desc: "Central hub for hospitals & clinics to manage tax invoices, track courier packages, and maintain buyer sub-profiles.",
    },
    {
      num: "07",
      title: "Batch & Warranty (FEFO)",
      desc: "Smart inventory tracking following First-Expiry-First-Out for sterile items, plus serial warranty logs for machines.",
    },
    {
      num: "08",
      title: "UPI & Instant Refunds",
      desc: "Integration with corporate card gateways and UPI, with auto-refund triggers if order validation documentation fails.",
    },
    {
      num: "09",
      title: "Clinical Product Support",
      desc: "On-demand online consult bookings with clinical specialists to assist in correct brace sizing and device specs.",
    },
    {
      num: "10",
      title: "B2B Admin Control Panel",
      desc: "Back-office inventory replenishment alerts, bulk-pricing matrices, and warehouse delivery coordinates tracking.",
    },
  ];

  const leftDescriptions = [
    "Lakshmi Pharma & Surgicals is a modern e-commerce platform designed to distribute medical devices, clinic gear, and surgical supplies with doorstep logistics and scale.",
    "The 10 core features are built directly into the codebase to bridge clinic/hospital profiles, B2B compliance workflows, and equipment tracking.",
    "The potential revenue increase is significant for clinical providers that optimize their supply procurement using our system, starting as early as the first month.",
    "Our architecture auto-scales from single servers to elastic multi-region nodes on Microsoft Azure to support millions of healthcare supply checkouts."
  ];

  return (
    <div className="min-h-screen lg:h-screen w-full bg-[#FAF9F6] text-[#1A1A1A] p-4 lg:p-10 flex flex-col lg:overflow-hidden font-sans selection:bg-blue-100">
      
      {/* Outer Border Box */}
      <div className="h-full w-full border border-dashed border-gray-300 rounded-2xl lg:rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-2xl relative bg-[#ECE9DF]">
        
        {/* LEFT COLUMN (Gutter Sidebar) */}
        <div className="w-full lg:w-80 shrink-0 border-b lg:border-b-0 lg:border-r border-dashed border-gray-200 p-6 lg:p-8 flex flex-col sm:flex-row lg:flex-col justify-between items-start sm:items-center lg:items-start relative z-10 select-none bg-[#E3E0D5]">
          {/* Internal guide lines */}
          <div className="absolute top-0 right-4 h-full border-r border-dashed border-gray-200/40 pointer-events-none hidden lg:block" />
          
          <div className="space-y-1">
            <h1 className="text-2xl uppercase lg:text-3xl font-black tracking-tighter text-[#1A1A1A]">
              lakshmi.
            </h1>
            <span className="text-[9px] lg:text-[10px] text-[#2B3E34] tracking-widest block font-extrabold uppercase">
              PHARMA & SURGICALS
            </span>
            <span className="text-[8px] lg:text-[9px] text-[#0b684c] tracking-widest block font-bold mt-0.5">
              PITCH PRESENTATION / 2026
            </span>
          </div>

          <div className="mt-4 sm:mt-0 lg:mt-12 max-w-sm flex items-center lg:items-start gap-4 lg:flex-col">
            {/* Asterisk in circle */}
            <div className="w-6 h-6 rounded-full border border-[#8D9073]/40 flex items-center justify-center text-xs font-mono text-[#8D9073]">
              *
            </div>
            <p className="text-xs lg:text-sm text-[#2B3E34] leading-relaxed font-semibold">
              {leftDescriptions[currentSlide]}
            </p>
          </div>
        </div>

        {/* RIGHT MAIN PRESENTATION WORKSPACE */}
        <div className="flex-1 p-6 lg:p-12 flex flex-col justify-between relative overflow-hidden bg-[#ECE9DF]">
          
          {/* Top category label */}
          <div className="flex justify-between items-center select-none text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-6 lg:mb-0">
            <span>
              {currentSlide === 0 && "01 // Overview"}
              {currentSlide === 1 && "02 // Ecosystem Capabilities"}
              {currentSlide === 2 && "03 // Infrastructure Cost & Budgeting"}
              {currentSlide === 3 && "04 // Architecture & Scaling"}
            </span>
            <span>
              Slide {currentSlide + 1} of 4
            </span>
          </div>

          {/* ACTIVE SLIDE VIEW */}
          <div className={`flex flex-col justify-center ${currentSlide === 0 ? "flex-1 h-full justify-between mt-4" : "my-auto py-4"}`}>
            
            {/* SLIDE 1: INTRO */}
            {currentSlide === 0 && (
              <div className="flex flex-col justify-between h-full flex-1">
                {/* Top Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  {/* Left Column: Heading */}
                  <div className="space-y-3">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-[#13382B] leading-none max-w-2xl">
                      100% DIGITAL LOGISTICS FOR SURGICALS
                    </h2>
                    <p className="text-sm font-bold tracking-widest text-[#8D9073] uppercase">
                      LAKSHMI PHARMA &amp; SURGICALS // B2B COMMERCE
                    </p>
                  </div>
                  
                  {/* Right Column: Avatar Spec Card */}
                  <div className="flex items-center gap-4 self-end md:self-auto">
                    <div className="text-[10px] sm:text-xs text-[#2B3E34] max-w-[220px] leading-relaxed text-right font-medium">
                      A clinical logistics administrator verifying wholesale equipment specs on the Lakshmi digital portal.
                    </div>
                    <img
                      src="/images/hero_doctor.png"
                      alt="Clinical Administrator"
                      className="w-16 h-16 rounded-lg object-cover object-top border border-[#8D9073]/40 shadow-md shrink-0 bg-white"
                    />
                  </div>
                </div>

                {/* Bottom Section: Graph Visual stretching full-width */}
                <div className="flex-1 flex flex-col justify-end mt-8 lg:mt-12">
                  <div className="w-full h-64 lg:h-80 relative select-none">
                    <svg className="w-full h-full" viewBox="0 0 1000 320" preserveAspectRatio="none">
                      {/* White Mountain (Background) */}
                      <path
                        d="M 0 280 L 100 180 L 180 240 L 260 220 L 340 160 L 420 210 L 500 140 L 580 70 L 660 200 L 740 220 L 820 210 L 900 120 L 980 230 L 1000 280 Z"
                        fill="#FFFFFF"
                      />
                      
                      {/* Sage Mountain (Foreground) */}
                      <path
                        d="M 0 280 L 100 230 L 180 250 L 260 245 L 340 190 L 420 140 L 500 180 L 580 220 L 660 240 L 740 235 L 820 220 L 900 150 L 980 225 L 1000 280 Z"
                        fill="#979A7C"
                        opacity="0.95"
                      />
                      
                      {/* Connecting Line */}
                      <path
                        d="M 100 180 L 340 160 L 580 70 L 900 120"
                        stroke="#8D9073"
                        strokeWidth="2"
                        fill="none"
                      />
                      
                      {/* Nodes */}
                      <circle cx="100" cy="180" r="5" fill="#8D9073" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="340" cy="160" r="5" fill="#8D9073" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="580" cy="70" r="5" fill="#8D9073" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="900" cy="120" r="5" fill="#8D9073" stroke="#FFFFFF" strokeWidth="2" />
                      
                      {/* Baseline ticks */}
                      {["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"].map((m, i) => {
                        const x = 100 + i * 80;
                        return (
                          <g key={i}>
                            <line x1={x} y1="280" x2={x} y2="288" stroke="#8D9073" strokeWidth="1" />
                            <text
                              x={x}
                              y="308"
                              fill="#8D9073"
                              fontSize="10"
                              fontWeight="bold"
                              textAnchor="middle"
                            >
                              {m}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {/* Peak Labels (B2B E-commerce Narrative & Benefits) */}
                    {/* Peak 1: Jan */}
                    <div className="absolute left-[10%] top-[56.25%] -translate-x-[10%] -translate-y-full -mt-3 bg-white/95 backdrop-blur-sm border border-[#8D9073]/40 rounded-xl p-2.5 shadow-md max-w-[150px] sm:max-w-[180px]">
                      <h4 className="text-[10px] sm:text-xs font-bold text-[#13382B] leading-none mb-0.5">
                        Direct B2B Procurement
                      </h4>
                      <p className="text-[8px] sm:text-[9px] text-[#2B3E34] leading-normal font-medium">
                        Instant digital access to surgical consumables & equipment, bypassing traditional sales queues.
                      </p>
                    </div>

                    {/* Peak 2: Apr */}
                    <div className="absolute left-[34%] top-[50%] -translate-x-1/2 -translate-y-full -mt-3 bg-white/95 backdrop-blur-sm border border-[#8D9073]/40 rounded-xl p-2.5 shadow-md max-w-[150px] sm:max-w-[180px]">
                      <h4 className="text-[10px] sm:text-xs font-bold text-[#13382B] leading-none mb-0.5">
                        Credential Gatekeeping
                      </h4>
                      <p className="text-[8px] sm:text-[9px] text-[#2B3E34] leading-normal font-medium">
                        Automated checks verify clinic authorizations and surgical compliance certificates during checkout.
                      </p>
                    </div>

                    {/* Peak 3: July */}
                    <div className="absolute left-[58%] top-[21.875%] -translate-x-1/2 -translate-y-full -mt-3 bg-[#13382B] border border-[#8D9073]/40 rounded-xl p-2.5 shadow-md max-w-[150px] sm:max-w-[180px]">
                      <h4 className="text-[10px] sm:text-xs font-bold text-white leading-none mb-0.5">
                        Sterile FEFO Rotation
                      </h4>
                      <p className="text-[8px] sm:text-[9px] text-white/80 leading-normal font-medium">
                        Smart inventory rotation prevents batch expirations, ensuring optimal clinical product shelf-life.
                      </p>
                    </div>

                    {/* Peak 4: Nov */}
                    <div className="absolute left-[90%] top-[37.5%] -translate-x-[85%] -translate-y-full -mt-3 bg-white/95 backdrop-blur-sm border border-[#8D9073]/40 rounded-xl p-2.5 shadow-md max-w-[150px] sm:max-w-[180px]">
                      <h4 className="text-[10px] sm:text-xs font-bold text-[#13382B] leading-none mb-0.5">
                        Doorstep Delivery
                      </h4>
                      <p className="text-[8px] sm:text-[9px] text-[#2B3E34] leading-normal font-medium">
                        Specialized transport handles medical goods securely with full serial logs & warranties.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 2: 10 CORE FEATURES */}
            {currentSlide === 1 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-2xl lg:text-3xl font-black text-[#13382B] tracking-tighter uppercase leading-none">
                    10 Core Platform Capabilities
                  </h2>
                  <p className="text-[10px] text-[#8D9073] font-bold tracking-widest uppercase">
                    COMPREHENSIVE B2B HEALTHCARE DISTRIBUTION ARCHITECTURE
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
                  {features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="border border-[#8D9073]/30 rounded-2xl p-5 bg-white hover:border-[#13382B] hover:bg-gray-50/20 transition-all flex flex-col justify-between min-h-[140px] lg:min-h-[150px] shadow-sm"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#13382B] text-white text-xs font-bold flex items-center justify-center shrink-0 mb-4 select-none">
                        {feature.num}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#13382B] mb-1.5 leading-tight">
                          {feature.title}
                        </h4>
                        <p className="text-[11px] leading-relaxed text-[#2B3E34]">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 3: FINANCIALS & INFRASTRUCTURE */}
            {currentSlide === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 flex justify-start">
                  {/* Concave card showing total budget */}
                  <div
                    className="w-full max-w-sm h-80 lg:h-96 text-white p-10 flex flex-col justify-between relative rounded-3xl shadow-xl transition-transform hover:scale-[1.01]"
                    style={{
                      background: "radial-gradient(circle at bottom left, transparent 32px, #1A1A1A 33px)"
                    }}
                  >
                    <div className="text-8xl lg:text-9xl font-black tracking-tighter leading-none select-none">
                      ₹95k
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">
                        Total Project Budget
                      </p>
                      <p className="text-xs font-medium text-gray-300 leading-relaxed">
                        Includes custom production setup, secure database configuration, and cloud hosting architecture deployment.
                      </p>
                    </div>
                    {/* Asterisk inside cutout corner */}
                    <div className="absolute bottom-2.5 left-2.5 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono text-white/60">
                      *
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <h3 className="text-2xl font-black text-[#13382B] uppercase flex items-center gap-2 select-none"> Infrastructure Costing & Development
                  </h3>
                  
                  {/* Overlapping, stepped-up Bar Chart Container matching the reference image */}
                  <div className="h-80 sm:h-96 flex items-end justify-center relative pb-8 select-none">
                    {/* Base line */}
                    <div className="absolute bottom-8 left-0 w-full border-b border-dashed border-[#8D9073]/40" />
                    
                    {/* Database Bar: 5K, height 25%, z-10 */}
                    <div className="w-28 sm:w-36 lg:w-44 flex flex-col justify-end h-full relative z-10 pb-8">
                      <div className="w-full h-[25%] border border-[#8D9073]/30 rounded-2xl bg-stripes relative shadow-sm transition-transform hover:scale-[1.02] duration-300">
                        <span className="absolute top-3 left-3 bg-[#13382B] text-white text-[9px] sm:text-xs font-bold px-2.5 py-1.5 rounded-md shadow-sm z-20">
                          5K
                        </span>
                      </div>
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] font-bold text-[#8D9073] whitespace-nowrap">
                        Database
                      </span>
                    </div>

                    {/* Storage & Mail Bar: 5K, height 38%, z-20, overlapped */}
                    <div className="w-28 sm:w-36 lg:w-44 flex flex-col justify-end h-full relative z-20 -ml-10 sm:-ml-14 lg:-ml-18 pb-8">
                      <div className="w-full h-[38%] border border-[#8D9073]/30 rounded-2xl bg-stripes relative shadow-sm transition-transform hover:scale-[1.02] duration-300">
                        <span className="absolute top-3 left-3 bg-[#13382B] text-white text-[9px] sm:text-xs font-bold px-2.5 py-1.5 rounded-md shadow-sm z-20">
                          5K
                        </span>
                      </div>
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] font-bold text-[#8D9073] whitespace-nowrap">
                        Mail/Storage
                      </span>
                    </div>

                    {/* Hosting Bar: 25K, height 55%, z-30, overlapped */}
                    <div className="w-28 sm:w-36 lg:w-44 flex flex-col justify-end h-full relative z-30 -ml-10 sm:-ml-14 lg:-ml-18 pb-8">
                      <div className="w-full h-[55%] border border-[#8D9073]/30 rounded-2xl bg-stripes relative shadow-sm transition-transform hover:scale-[1.02] duration-300">
                        <span className="absolute top-3 left-3 bg-[#13382B] text-white text-[9px] sm:text-xs font-bold px-2.5 py-1.5 rounded-md shadow-sm z-20">
                          25K
                        </span>
                      </div>
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] font-bold text-[#8D9073] whitespace-nowrap">
                        Hosting
                      </span>
                    </div>

                    {/* Setup / Dev Bar: 60K (Vibrant Accent Blue), height 90%, z-40, overlapped */}
                    <div className="w-28 sm:w-36 lg:w-44 flex flex-col justify-end h-full relative z-40 -ml-10 sm:-ml-14 lg:-ml-18 pb-8">
                      <div className="w-full h-[90%] border border-[#8D9073]/30 rounded-2xl bg-blue-600 relative shadow-xl transition-transform hover:scale-[1.02] duration-300">
                        <span className="absolute top-3 left-3 bg-[#13382B] text-white text-[9px] sm:text-xs font-bold px-2.5 py-1.5 rounded-md shadow-sm z-20">
                          60K
                        </span>
                      </div>
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] font-bold text-[#13382B] whitespace-nowrap">
                        Setup & Dev
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between text-xs text-[#2B3E34] font-semibold select-none pt-2">
                    <span>* DB, Storage & Hosting reflect Annual AMC (₹35,000)</span>
                    <span>* Setup & Dev represents one-time launch fee</span>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 4: TECH STACK & CLOSING PITCH */}
            {currentSlide === 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Tech Stack Cards */}
                <div className="lg:col-span-6 space-y-4">
                  <h3 className="text-3xl font-black text-[#13382B] tracking-tighter uppercase leading-none">
                    Scale-Ready Infrastructure
                  </h3>
                  <p className="text-[10px] text-[#8D9073] font-bold tracking-widest uppercase mb-2">
                    Production Stack including Mail & Cloud Storage
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="border border-[#8D9073]/30 rounded-2xl p-5 bg-white hover:bg-gray-50/20 shadow-sm flex items-start gap-4 transition-all">
                      <span className="w-14 h-14 rounded-xl bg-[#13382B] flex items-center justify-center text-sm font-mono font-bold text-white shrink-0">
                        NJS
                      </span>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[#13382B] mb-0.5">Next.js Framework</h4>
                        <p className="text-xs text-[#2B3E34] leading-relaxed">Server Rendering (SSR) for fast LCP & SEO indexing.</p>
                      </div>
                    </div>

                    <div className="border border-[#8D9073]/30 rounded-2xl p-5 bg-white hover:bg-gray-50/20 shadow-sm flex items-start gap-4 transition-all">
                      <span className="w-14 h-14 rounded-xl bg-[#13382B] flex items-center justify-center text-sm font-mono font-bold text-white shrink-0">
                        MDB
                      </span>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[#13382B] mb-0.5">MongoDB Database</h4>
                        <p className="text-xs text-[#2B3E34] leading-relaxed">Document store for client sub-profiles & batch logs.</p>
                      </div>
                    </div>

                    <div className="border border-[#8D9073]/30 rounded-2xl p-5 bg-white hover:bg-gray-50/20 shadow-sm flex items-start gap-4 transition-all">
                      <span className="w-14 h-14 rounded-xl bg-[#13382B] flex items-center justify-center text-sm font-mono font-bold text-white shrink-0">
                        AZR
                      </span>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[#13382B] mb-0.5">Microsoft Azure</h4>
                        <p className="text-xs text-[#2B3E34] leading-relaxed">Elastic cloud scaling for handling peak B2B traffic spikes.</p>
                      </div>
                    </div>

                    <div className="border border-[#8D9073]/30 rounded-2xl p-5 bg-white hover:bg-gray-50/20 shadow-sm flex items-start gap-4 transition-all">
                      <span className="w-14 h-14 rounded-xl bg-[#13382B] flex items-center justify-center text-sm font-mono font-bold text-white shrink-0">
                        RSN
                      </span>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[#13382B] mb-0.5">Resend Mail (Pro)</h4>
                        <p className="text-xs text-[#2B3E34] leading-relaxed">High-deliverability engine for tracking and invoice emails.</p>
                      </div>
                    </div>

                    <div className="border border-[#8D9073]/30 rounded-2xl p-5 bg-white hover:bg-gray-50/20 shadow-sm flex items-start gap-4 sm:col-span-2 transition-all">
                      <span className="w-14 h-14 rounded-xl bg-[#13382B] flex items-center justify-center text-sm font-mono font-bold text-white shrink-0">
                        CFR
                      </span>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[#13382B] mb-0.5">Cloudflare R2 Bucket</h4>
                        <p className="text-xs text-[#2B3E34] leading-relaxed">S3-compatible secure bucket storing clinical credentials, warranties, and daily backups.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Closing Pitch Card */}
                <div className="lg:col-span-6 flex justify-end">
                  <div
                    className="w-full max-w-sm h-80 lg:h-96 text-white p-10 flex flex-col justify-between relative rounded-3xl shadow-xl transition-transform hover:scale-[1.01]"
                    style={{
                      background: "radial-gradient(circle at bottom left, transparent 32px, #1A1A1A 33px)"
                    }}
                  >
                    <div>
                      <h3 className="text-3xl font-black tracking-tight leading-tight mb-4">
                        Partner with <br /> Lakshmi Pharma.
                      </h3>
                      <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                        We are ready to deploy this custom e-commerce solution. Contact our team to review integration timelines and setup schedules.
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <a
                        href="mailto:support@lakshmipharma.com"
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-8 py-3.5 rounded-full transition-all shadow-md select-none text-center"
                      >
                        Get in Touch
                      </a>
                      <Link
                        to="/"
                        className="text-xs font-bold text-white hover:underline select-none"
                      >
                        Exit Presentation
                      </Link>
                    </div>
                    {/* Asterisk inside cutout corner */}
                    <div className="absolute bottom-2.5 left-2.5 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono text-white/60">
                      *
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* BOTTOM NAVIGATION CONTROLS */}
          <div className="flex items-center justify-between select-none border-t border-dashed border-gray-200 pt-6 mt-6 lg:mt-0">
            {/* Dots Indicator */}
            <div className="flex items-center gap-3">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlide === idx ? "w-8 bg-[#1A1A1A]" : "w-2 bg-gray-200 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="text-xs font-bold text-gray-400">
              Slide {currentSlide + 1} of 4
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentSlide((prev) => Math.max(prev - 1, 0))}
                disabled={currentSlide === 0}
                className={`p-2.5 rounded-full border transition-all ${
                  currentSlide === 0
                    ? "border-gray-100 text-gray-300 cursor-not-allowed"
                    : "border-gray-200 text-[#1A1A1A] hover:bg-gray-50 cursor-pointer active:scale-95 shadow-sm"
                }`}
              >
                <ArrowLeft size={14} />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => Math.min(prev + 1, 3))}
                disabled={currentSlide === 3}
                className={`p-2.5 rounded-full border transition-all ${
                  currentSlide === 3
                    ? "border-gray-100 text-gray-300 cursor-not-allowed"
                    : "border-gray-200 text-[#1A1A1A] hover:bg-gray-50 cursor-pointer active:scale-95 shadow-sm"
                }`}
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
