"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SquigglyText } from "@/components/ui/squiggly-text";

function RoadBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Perspective highway */}
      <div className="highway-wrap">
        <div className="highway">
          <div className="lane-track lane-left"><div className="lane" /></div>
          <div className="lane-track lane-center"><div className="lane" /></div>
          <div className="lane-track lane-right"><div className="lane" /></div>
        </div>
      </div>
    </div>
  );
}

const LogisticsHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Pause all hero animations while the section is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        @keyframes shimmer {
          0% { transform: translateX(0); }
          100% { transform: translateX(200%); }
        }

        @keyframes borderGlow {
          0%, 100% { border-color: rgba(34, 211, 238, 0.3); box-shadow: 0 0 20px rgba(34, 211, 238, 0.2); }
          50% { border-color: rgba(34, 211, 238, 0.8); box-shadow: 0 0 40px rgba(34, 211, 238, 0.4); }
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
        }

        .gradient-bg {
          background:
            radial-gradient(ellipse 60% 45% at 85% 10%, rgba(219, 234, 254, 0.7) 0%, transparent 70%),
            radial-gradient(ellipse 55% 40% at 10% 80%, rgba(254, 226, 226, 0.45) 0%, transparent 70%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          position: relative;
          overflow: clip;
        }

        .highway-wrap {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 88%;
          perspective: 520px;
          perspective-origin: 50% 0%;
          mask-image: linear-gradient(to bottom, transparent 0%, black 30%);
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 30%);
        }
        .highway {
          position: absolute;
          left: 50%;
          bottom: -10%;
          width: min(900px, 100%);
          height: 260%;
          transform: translateX(-50%) rotateX(72deg);
          transform-origin: 50% 100%;
          background: linear-gradient(90deg, transparent 0%, #e5e9f0 10%, #eef1f5 50%, #e5e9f0 90%, transparent 100%);
          border-left: 4px solid rgba(148, 163, 184, 0.55);
          border-right: 4px solid rgba(148, 163, 184, 0.55);
        }
        @keyframes laneMove {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(0, 120px, 0); }
        }
        .lane-track {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 7px;
          overflow: hidden;
        }
        .lane {
          position: absolute;
          top: -120px;
          bottom: 0;
          left: 0;
          right: 0;
          background-image: linear-gradient(to bottom, #94a3b8 0 55%, transparent 55% 100%);
          will-change: transform;
          background-size: 100% 120px;
          animation: laneMove 1.1s linear infinite;
        }
        .lane-left { left: 33%; }
        .lane-center { left: calc(50% - 3.5px); }
        .lane-center .lane {
          background-image: linear-gradient(to bottom, #f59e0b 0 55%, transparent 55% 100%);
        }
        .lane-right { left: 67%; }

        .hero-paused *,
        .hero-paused *::before,
        .hero-paused *::after {
          animation-play-state: paused !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .lane { animation: none; }
        }

        .animate-slide-up {
          animation: slideUp 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-fade-scale {
          animation: fadeInScale 0.9s ease-out forwards;
        }

        .delay-1 { animation-delay: 0.15s; }
        .delay-2 { animation-delay: 0.3s; }

        .floating {
          animation: float 5s ease-in-out infinite;
        }

        .accent-line {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #06b6d4, transparent);
          margin: 0 auto;
        }

        .badge-premium {
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(14, 165, 233, 0.05) 100%);
          border: 1px solid rgba(34, 211, 238, 0.3);
          backdrop-filter: blur(20px);
          transition: all 0.4s ease;
        }

        .badge-premium:hover {
          border-color: rgba(34, 211, 238, 0.6);
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(14, 165, 233, 0.1) 100%);
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.2);
        }

        .btn-primary {
          position: relative;
          background: linear-gradient(135deg, #06b6d4 0%, #0ea5e9 50%, #3b82f6 100%);
          background-size: 200% 200%;
          color: white;
          font-weight: 600;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: 0.5px;
          box-shadow: 0 20px 50px rgba(6, 182, 212, 0.3);
          border: none;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          animation: shimmer 3s linear infinite;
          will-change: transform;
        }

        .btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .btn-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 30px 70px rgba(6, 182, 212, 0.4);
          background-position: 100% 0;
        }

        .btn-primary:hover::after {
          opacity: 1;
        }

        .btn-secondary {
          position: relative;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          border: 1.5px solid rgba(15, 23, 42, 0.15);
          color: #0f172a;
          font-weight: 600;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: 0.5px;
        }

        .btn-secondary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, rgba(6, 182, 212, 0.2), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .btn-secondary:hover {
          border-color: rgba(34, 211, 238, 0.8);
          background: rgba(6, 182, 212, 0.1);
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.3), inset 0 0 20px rgba(34, 211, 238, 0.05);
          transform: translateY(-4px);
        }

        .btn-secondary:hover::before {
          opacity: 1;
        }

        .heading-premium {
          font-size: clamp(2.6rem, 8vw, 6rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          line-height: 1.1;
          text-rendering: optimizeLegibility;
        }

        .gradient-text {
          background: linear-gradient(135deg, #06b6d4 0%, #22d3ee 25%, #06daea 50%, #0ea5e9 75%, #3b82f6 100%);
          background-size: 300% 300%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 8s ease infinite;
        }

        .subtitle-premium {
          font-size: clamp(1rem, 2.2vw, 1.3rem);
          font-weight: 300;
          letter-spacing: 0.3px;
          line-height: 1.6;
          color: #475569;
        }

        .pulse-accent {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>

      <section
        ref={sectionRef}
        className={`relative w-full min-h-screen overflow-clip gradient-bg ${inView ? "" : "hero-paused"} pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 md:pb-24 flex flex-col items-center justify-center`}
        style={{ touchAction: "pan-y" }}
      >
        {/* Highway background */}
        <RoadBackground />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12">
          <div className="max-w-5xl w-full text-center space-y-10">
            {/* Main Content */}
            <div className={`space-y-8 ${isLoaded ? "animate-slide-up" : "opacity-0"}`}>
              {/* Accent Line */}
              <div className="accent-line opacity-60" />

              {/* Heading */}
              <h1 className="heading-premium text-slate-900">
                Taşımacılıkta
                <br className="hidden sm:block" />
                <span className="block">
                  {inView ? (
                    <SquigglyText steps={4} stepDuration={90} scale={[4, 6]}>
                      <span className="gradient-text">Yeni Standart</span>
                    </SquigglyText>
                  ) : (
                    <span className="gradient-text inline-block">Yeni Standart</span>
                  )}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="subtitle-premium max-w-3xl mx-auto">
                Hızlı, güvenli ve ekonomik taşımacılık çözümleri ile işletmenizi büyütün.{" "}
                <br className="hidden sm:block" />
                24/7 müşteri desteği ve garantili teslimat hizmeti sunuyoruz.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 ${
                isLoaded ? "animate-slide-up delay-2" : "opacity-0"
              }`}
            >
              <Link href="/iletisim" className="group w-full sm:w-auto">
                <button className="w-full sm:w-auto px-10 py-4 btn-primary text-white font-semibold text-sm sm:text-base rounded-xl flex items-center justify-center gap-3 group-hover:gap-4">
                  <span className="relative z-10">Hemen Teklif Al</span>
                  <ArrowRight className="w-5 h-5 transition-all duration-300 relative z-10 group-hover:translate-x-2" />
                </button>
              </Link>
              <Link href="/hakkimizda" className="group w-full sm:w-auto">
                <button className="w-full sm:w-auto px-10 py-4 btn-secondary text-slate-800 font-semibold text-sm sm:text-base rounded-xl transition-all duration-300">
                  Biz Kimiz?
                </button>
              </Link>
            </div>

          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/40 to-transparent z-5" />
      </section>
    </>
  );
};

export default LogisticsHero;
