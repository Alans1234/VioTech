import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scene3D } from './three/Scene3D';
import { cn } from '../lib/utils';
import { 
  ArrowRight, Cpu, Globe, Shield, Zap, BarChart3, 
  Users, Code2, Layers, Network, Rocket, Terminal,
  ChevronRight, Play, ExternalLink, Mail, Phone, MapPin
} from 'lucide-react';
import Lenis from 'lenis';
import { motion, useScroll, useTransform } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function ViotechSite() {
  const mainRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      // Hero Entrance
      const tl = gsap.timeline();
      tl.from('.hero-title span', {
        y: 150,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'expo.out',
      })
      .from('.hero-ui', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.8');

      // Parallax Sections
      gsap.utils.toArray('.parallax-bg').forEach((bg: any) => {
        gsap.to(bg, {
          scrollTrigger: {
            trigger: bg,
            scrub: true,
          },
          y: -100,
          ease: 'none',
        });
      });

      // Horizontal Scroll Showcase
      const showcaseTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.showcase-section',
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
        }
      });

      showcaseTl.to('.showcase-container', {
        xPercent: -75,
        ease: 'none',
      });

      // Reveal Animations
      gsap.utils.toArray('.reveal-up').forEach((elem: any) => {
        gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: 'top 90%',
          },
          y: 100,
          opacity: 0,
          duration: 1,
          ease: 'power4.out',
        });
      });

      // Magnetic Buttons
      const buttons = document.querySelectorAll('.magnetic-btn');
      buttons.forEach((btn: any) => {
        btn.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: 'power2.out',
          });
        });
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)',
          });
        });
      });

    }, mainRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-[#020202] text-white overflow-x-hidden">
      {/* Custom Cursor / Glow */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] mix-blend-screen">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(0,210,255,0.05)_0%,transparent_50%)]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex justify-between items-center mix-blend-difference">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center rotate-12 hover:rotate-0 transition-transform duration-500">
            <Cpu className="text-black w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter">VIOTECH</span>
        </div>
        <div className="hidden lg:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
          <a href="#solutions" className="hover:text-brand-blue transition-all">Solutions</a>
          <a href="#process" className="hover:text-brand-blue transition-all">Process</a>
          <a href="#showcase" className="hover:text-brand-blue transition-all">Showcase</a>
          <a href="#contact" className="hover:text-brand-blue transition-all">Connect</a>
          <button className="magnetic-btn px-8 py-3 rounded-full border border-white/20 hover:border-brand-blue hover:bg-brand-blue hover:text-black transition-all duration-500">
            Start Project
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-8 overflow-hidden">
        <Scene3D />
        
        <div className="relative z-10 text-center">
          <div className="hero-ui mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/5 text-[10px] font-bold uppercase tracking-widest text-brand-blue">
            <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
            Next-Gen Enterprise Intelligence
          </div>
          
          <h1 className="hero-title text-[12vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter mb-12">
            <span className="block overflow-hidden"><span className="inline-block">BEYOND</span></span>
            <span className="block overflow-hidden">
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-violet to-brand-cyan">LIMITS</span>
            </span>
          </h1>

          <div className="hero-ui flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
            <p className="text-white/40 text-sm max-w-xs text-left leading-relaxed border-l border-white/10 pl-6">
              Architecting the digital backbone for the world's most innovative organizations.
            </p>
            <div className="flex gap-4">
              <button className="magnetic-btn group w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:bg-brand-blue transition-colors">
                <Play className="w-6 h-6 fill-current" />
              </button>
              <div className="text-left">
                <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Showreel 2026</div>
                <div className="text-sm font-medium">Watch Innovation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] rotate-90 mb-8">Scroll</div>
          <div className="w-[1px] h-16 bg-gradient-to-b from-brand-blue to-transparent" />
        </div>
      </section>

      {/* Core Solutions - Grid Layout */}
      <section id="solutions" className="py-40 px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
            <div className="reveal-up">
              <div className="text-brand-blue text-xs font-bold uppercase tracking-[0.4em] mb-6">01 // Expertise</div>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">SYSTEMS OF<br />INTELLIGENCE.</h2>
            </div>
            <p className="reveal-up text-white/40 max-w-sm text-lg leading-relaxed">
              We build specialized infrastructure that transforms raw data into strategic dominance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
            <SolutionItem 
              icon={<Terminal />}
              title="Neural Ops"
              desc="Deployment of custom LLMs and computer vision models at scale."
            />
            <SolutionItem 
              icon={<Network />}
              title="Mesh Network"
              desc="Ultra-low latency edge computing for real-time global operations."
            />
            <SolutionItem 
              icon={<Shield />}
              title="Quantum Guard"
              desc="Post-quantum cryptographic standards for future-proof security."
            />
            <SolutionItem 
              icon={<Layers />}
              title="Data Fabric"
              desc="Unified data architecture for seamless multi-cloud integration."
            />
            <SolutionItem 
              icon={<Rocket />}
              title="Hyper Scale"
              desc="Auto-scaling infrastructure that grows with your ambition."
            />
            <SolutionItem 
              icon={<Cpu />}
              title="Silicon Logic"
              desc="Custom hardware acceleration for specialized AI workloads."
            />
          </div>
        </div>
      </section>

      {/* Showcase - Horizontal Scroll */}
      <section id="showcase" className="showcase-section h-screen bg-white text-black overflow-hidden">
        <div className="showcase-container h-full flex items-center">
          <div className="min-w-screen px-20 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-[0.4em] mb-8 opacity-40">02 // Showcase</div>
            <h2 className="text-[15vw] font-black tracking-tighter leading-none">SELECTED<br />WORKS.</h2>
          </div>
          
          <ProjectCard 
            image="https://picsum.photos/seed/tech1/1200/800"
            title="AETHER CORE"
            category="AI Infrastructure"
            year="2025"
          />
          <ProjectCard 
            image="https://picsum.photos/seed/tech2/1200/800"
            title="NEON MESH"
            category="Edge Computing"
            year="2026"
          />
          <ProjectCard 
            image="https://picsum.photos/seed/tech3/1200/800"
            title="VOID SHELL"
            category="Cyber Security"
            year="2026"
          />
        </div>
      </section>

      {/* Process Section - Interactive Timeline */}
      <section id="process" className="py-40 px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="reveal-up text-center mb-32">
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">THE BLUEPRINT.</h2>
            <p className="text-white/40 max-w-xl mx-auto">Our methodology is engineered for precision and speed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ProcessStep number="01" title="Discovery" desc="Deep audit of existing systems and strategic goals." />
            <ProcessStep number="02" title="Architecture" desc="Designing the custom technological backbone." />
            <ProcessStep number="03" title="Deployment" desc="Phased rollout with zero-downtime migration." />
            <ProcessStep number="04" title="Evolution" desc="Continuous optimization and AI-driven scaling." />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="reveal-up">
            <h2 className="text-7xl md:text-9xl font-bold tracking-tighter leading-none mb-12">LET'S<br />BUILD.</h2>
            <div className="space-y-8">
              <ContactInfo icon={<Mail />} label="Email" value="hello@viotech.systems" />
              <ContactInfo icon={<Phone />} label="Phone" value="+1 (555) 000-TECH" />
              <ContactInfo icon={<MapPin />} label="HQ" value="Silicon Valley, CA" />
            </div>
          </div>

          <div className="reveal-up glass p-12 rounded-3xl border-white/5">
            <form className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-blue outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Company</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-blue outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Project Details</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-blue outline-none transition-colors resize-none" />
              </div>
              <button className="w-full py-6 rounded-full bg-brand-blue text-black font-bold uppercase tracking-widest hover:scale-[1.02] transition-transform">
                Initialize Connection
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="max-w-7xl mx-auto mt-40 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-white/20">
          <div>© 2026 Viotech Systems // All Rights Reserved</div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full" />
            System Status: Operational
          </div>
        </div>
      </section>
    </div>
  );
}

function SolutionItem({ icon, title, desc }: { icon: React.ReactElement, title: string, desc: string }) {
  return (
    <div className="p-12 hover:bg-white/5 transition-all duration-700 group cursor-default">
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-brand-blue group-hover:text-black transition-all duration-500">
        {React.cloneElement(icon, { className: 'w-6 h-6' } as any)}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-white/30 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function ProjectCard({ image, title, category, year }: { image: string, title: string, category: string, year: string }) {
  return (
    <div className="min-w-[80vw] md:min-w-[45vw] h-[70vh] px-10 group">
      <div className="relative w-full h-full overflow-hidden rounded-3xl">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-10 left-10 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="text-[10px] font-bold uppercase tracking-widest text-brand-blue mb-2">{category} // {year}</div>
          <h3 className="text-4xl font-bold text-white">{title}</h3>
        </div>
      </div>
    </div>
  );
}

function ProcessStep({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="reveal-up group">
      <div className="text-5xl font-black text-white/5 mb-8 group-hover:text-brand-blue/20 transition-colors duration-500">{number}</div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-white/30 text-sm leading-relaxed">{desc}</p>
      <div className="w-full h-[1px] bg-white/5 mt-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-blue -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
      </div>
    </div>
  );
}

function ContactInfo({ icon, label, value }: { icon: React.ReactElement, label: string, value: string }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-blue group-hover:text-brand-blue transition-all duration-500">
        {React.cloneElement(icon, { className: 'w-5 h-5' } as any)}
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">{label}</div>
        <div className="text-lg font-medium">{value}</div>
      </div>
    </div>
  );
}
