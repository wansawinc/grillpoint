"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Pizza, Flame, Award, ChevronRight } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  const categories = [
    { title: "Artisan Pizza", icon: <Pizza size={32} />, desc: "Wood-fired, handcrafted with fresh mozzarella." },
    { title: "Famous Chicken", icon: <Flame size={32} />, desc: "Afghani, Roasted, Fried & Tandoori specials." },
    { title: "Steaming Momos", icon: <Award size={32} />, desc: "Juicy, perfectly spiced authentic momos." },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32">
        {/* Background blobs for modern liquid design */}
        <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-orange-600/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-red-600/10 blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-orange-500/30 text-orange-400 w-fit">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              <span className="text-sm font-semibold tracking-wider uppercase">Hot & Fresh</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-400">
                Taste the <br /> Magic of <br />
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Grill Point
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-neutral-400 max-w-lg leading-relaxed mt-4">
              Your ultimate destination for mouth-watering pizzas, crispy fries, authentic momos, and our signature Afghani & Tandoori chicken.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
              <Link href="/services" className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(234,88,12,0.5)] transition-all flex items-center gap-2 group">
                View Menu
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Base Illustration */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="relative h-[300px] sm:h-[400px] lg:h-[600px] w-full flex items-center justify-center p-4 sm:p-8 mt-12 lg:mt-0"
          >
            <div className="absolute inset-0 glass-card rounded-[3rem] -z-10 rotate-3 scale-105" />
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/10 rounded-[3rem] -z-10 -rotate-3 blur-sm" />
            
            <div className="relative w-full h-full glass rounded-[2rem] flex items-center justify-center overflow-hidden border border-white/20 shadow-2xl">
              <svg viewBox="0 0 100 100" className="w-64 h-64 md:w-80 md:h-80 drop-shadow-[0_0_40px_rgba(234,88,12,0.4)] animate-[spin_20s_linear_infinite]" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill="#eab308" stroke="#ca8a04" strokeWidth="4" />
                <circle cx="50" cy="50" r="40" fill="#facc15" />
                <circle cx="35" cy="35" r="5" fill="#ef4444" className="animate-pulse" style={{ animationDuration: '3s' }} />
                <circle cx="65" cy="45" r="5" fill="#ef4444" className="animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '3s' }} />
                <circle cx="45" cy="70" r="6" fill="#ef4444" className="animate-pulse" style={{ animationDelay: '1s', animationDuration: '3s' }} />
                <circle cx="20" cy="55" r="4" fill="#ef4444" className="animate-pulse" style={{ animationDelay: '1.5s', animationDuration: '3s' }} />
                
                <g stroke="#ca8a04" strokeWidth="1.5" opacity="0.6">
                  <line x1="50" y1="50" x2="50" y2="5" />
                  <line x1="50" y1="50" x2="93" y2="65" />
                  <line x1="50" y1="50" x2="7" y2="65" />
                </g>
                
                <g className="animate-[ping_3s_infinite_ease-in-out_alternate]" style={{ transformOrigin: '50px 50px' }}>
                  <path d="M50 50 L50 3 A47 47 0 0 1 94 33 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
                  <circle cx="70" cy="25" r="4" fill="#ef4444" />
                </g>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">Our Signatures</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col items-center text-center group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <div className="w-20 h-20 rounded-2xl glass mb-6 flex items-center justify-center text-orange-400 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-[0_0_30px_rgba(234,88,12,0.15)]">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{cat.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Promo Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden border border-orange-500/20"
          >
            <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-orange-500/30 blur-[80px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience the App</h2>
              <p className="text-xl text-neutral-300 mb-10 leading-relaxed">
                We matched our website to our modern Android app. Order faster, track hot deliveries, and get exclusive mobile-only discounts straight to your phone.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 glass border border-white/20 rounded-full text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-3">
                  <Image src="/logo.png" alt="App Icon" width={24} height={24} className="rounded-md" />
                  Get Android App
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
