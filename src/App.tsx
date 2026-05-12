/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Clock, 
  MapPin, 
  Star, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Book', href: '#booking' },
  ];

  const handleBookingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    
    const message = `🦷 *New Appointment Request — RN Dental Clinic*\n\n` +
      `👤 *Name:* ${data.name}\n` +
      `🎂 *Age:* ${data.age}\n` +
      `📞 *Phone:* ${data.phone}\n` +
      `📍 *Place:* ${data.place}\n` +
      `📅 *Date:* ${data.date}\n` +
      `🕐 *Time:* ${data.time}\n` +
      `🚨 *Medical Concern:* ${data.concern}\n\n` +
      `_Sent via RN Dental Clinic website_`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/919150918630?text=${encoded}`, '_blank');
  };

  return (
    <div className="min-h-screen selection:bg-gold-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream-50/80 backdrop-blur-xl border-b border-ink-900/5 py-3 shadow-sm' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <span className="font-serif text-2xl font-light tracking-tight italic text-ink-900">
              RN Dental<span className="text-gold-500">.</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-[10px] uppercase tracking-[0.2em] font-black text-ink-900 hover:text-gold-500 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-ink-900 flex items-center justify-center text-ink-900 hover:bg-ink-900 hover:text-white transition-all cursor-pointer shadow-md" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
              <Calendar size={18} />
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-ink-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-cream-50 flex flex-col items-center justify-center gap-8 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-serif text-4xl font-bold text-ink-900 hover:text-gold-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-4 px-10 py-4 bg-ink-900 text-cream-50 text-sm font-semibold uppercase tracking-widest rounded-full"
            >
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden pt-20 bg-cream-50">
        {/* Abstract Background Design */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[radial-gradient(circle_at_center,var(--color-cream-100)_0%,transparent_70%)] opacity-80" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.05, scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute -right-20 top-1/4 "
          >
            <svg width="600" height="600" viewBox="0 0 200 200" fill="none" className="text-gold-500">
              <path d="M100 10 C60 10 20 40 20 80 C20 110 30 130 40 155 C50 180 60 210 75 210 C85 210 90 195 95 180 C97 172 99 165 100 165 C101 165 103 172 105 180 C110 195 115 210 125 210 C140 210 150 180 160 155 C170 130 180 110 180 80 C180 40 140 10 100 10Z" fill="currentColor" />
            </svg>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 mb-6 border border-gold-500/30 text-gold-500 text-[10px] uppercase tracking-widest rounded-full backdrop-blur-sm bg-white/30"
            >
              Trusted Since 2012 — Kollamkode, TN
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-ink-900 leading-[1.1] mb-8"
            >
              Excellence in <br />
              <span className="italic font-medium">Modern Dental</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-lg leading-relaxed text-ink-900 font-medium mb-10 max-w-md"
            >
              RN Dental Clinic brings together advanced technology and a compassionate touch to help you achieve the smile you've always dreamed of.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-wrap items-center gap-8"
            >
              <button 
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-4 bg-ink-900 text-white text-xs uppercase tracking-widest rounded-full hover:bg-gold-500 transition-colors shadow-2xl shadow-ink-900/10"
              >
                Book Appointment
              </button>
              <a 
                href="https://wa.me/919150918630" 
                target="_blank" 
                className="px-10 py-4 border-2 border-ink-900 text-ink-900 text-xs uppercase tracking-widest rounded-full hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all flex items-center gap-3 font-black shadow-lg bg-white/80 backdrop-blur-sm group"
              >
                <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center text-white transition-transform group-hover:scale-110">
                  <MessageCircle size={12} fill="currentColor" />
                </div>
                Consult via WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-16 flex gap-10"
            >
              {[
                { label: 'Google Rating', val: '5.0★' },
                { label: 'Happy Patients', val: '1k+' },
                { label: 'Pain-Free Policy', val: '100%' }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="font-serif text-3xl font-bold text-gold-500">{stat.val}</div>
                  <div className="text-[10px] uppercase tracking-widest text-ink-900 mt-1 font-black">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative"
          >
            <div className="w-[480px] h-[600px] bg-cream-100 rounded-[200px] relative overflow-hidden flex items-center justify-center border border-ink-900/10 shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" 
                alt="Dr. Nivedita - Chief Dentist" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110"
                referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent" />
               <div className="absolute bottom-10 right-10 text-right">
                  <div className="text-[10px] uppercase tracking-widest text-ink-900/40 font-black mb-1">Batch No.</div>
                  <div className="font-serif text-2xl italic text-ink-900">001 / Professional</div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl aspect-[3/4] border-2 border-ink-900">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800" 
                  alt="Dr. Nivedita" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/90 mb-1 font-black">Chief Dentist</div>
                  <h3 className="font-serif text-3xl text-white italic font-medium">Dr. Nivedita</h3>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-ink-900/5 rounded-full blur-3xl" />
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-12 bottom-12 p-8 bg-white/90 backdrop-blur-xl rounded-2xl border border-white shadow-xl max-w-[240px] hidden xl:block"
              >
                <div className="text-[10px] uppercase tracking-widest text-gold-600 font-black mb-2">Expertise</div>
                <div className="text-sm leading-relaxed text-ink-900 italic font-bold">
                  Specializing in Aesthetic Restorations and Painless Endodontics.
                </div>
              </motion.div>
            </motion.div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500 mb-6 block">Our Vision</span>
              <h2 className="font-serif text-5xl md:text-6xl text-ink-900 leading-tight mb-8 font-medium">
                Gentle Care. <br />
                <span className="italic">Advanced Expertise.</span>
              </h2>
              <div className="space-y-6 text-lg text-ink-900 font-bold leading-relaxed">
                <p>
                  At RN Dental Clinic, we believe that dental visits shouldn't be stressful. Located in the heart of Kollamkode, we've created a sanctuary of health and beauty.
                </p>
                <p>
                  Our practice is built on the foundation of the <strong>latest aesthetic dentistry</strong> and painless procedures. Whether it's a routine cleaning or a complex restoration, we use precision-led techniques to ensure lasting results.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {[
                  { icon: <Zap size={20} />, title: "Modern Tech", desc: "Equipped with state-of-the-art diagnostic tools." },
                  { icon: <Clock size={20} />, title: "Evening Availability", desc: "Open 5 PM – 8:30 PM for working professionals." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-cream-100 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-ink-900">{item.title}</h4>
                      <p className="text-sm text-ink-700">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500 mb-6 block">Premium Treatments</span>
            <h2 className="font-serif text-5xl md:text-6xl text-ink-900 mb-6 font-medium">Expert Oral Care</h2>
            <p className="text-ink-900 text-lg font-bold leading-relaxed">
              We offer a full spectrum of dental services, from preventative maintenance to transformative aesthetic enhancements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Dental Scaling", desc: "Deeper cleaning to remove hardened plaque and prevent gum disease.", badge: "Bestseller" },
              { title: "Teeth Whitening", desc: "Professional bleaching for a bright, naturally aesthetic smile." },
              { title: "Root Canal Therapy", desc: "Advanced endodontic care using precision rotary systems." },
              { title: "Crowns & Bridges", desc: "High-quality ceramic restorations for lasting strength." },
              { title: "Tooth Extraction", desc: "Safe, painless extractions with focus on future restoration." },
              { title: "Aesthetic Composite", desc: "Skillful bonding to repair chips, gaps, or discolorations." }
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-2xl border border-ink-900/10 transition-all hover:shadow-xl hover:shadow-ink-900/10 group"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-cream-50 rounded-2xl flex items-center justify-center text-gold-500 group-hover:bg-ink-900 group-hover:text-white transition-colors duration-500 border border-gold-500/10">
                    <span className="font-serif text-2xl font-medium italic">{(i+1).toString().padStart(2, '0')}</span>
                  </div>
                  {service.badge && (
                    <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 border border-gold-500/50 text-gold-500 rounded-full bg-gold-500/5">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-2xl text-ink-900 mb-4 font-semibold">{service.title}</h3>
                <p className="text-ink-900 text-sm leading-relaxed mb-8 font-medium">{service.desc}</p>
                <button className="flex items-center gap-2 text-ink-900 text-[10px] font-bold uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                  Discovery <ArrowRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-32 bg-cream-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500 mb-6 block">Real Experiences</span>
              <h2 className="font-serif text-5xl md:text-6xl text-ink-900">What Our Patients Say</h2>
            </div>
            <div className="flex items-center gap-3 bg-cream-100 px-6 py-3 rounded-full border border-cream-200">
              <div className="flex text-gold-500"><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /></div>
              <span className="text-sm font-bold text-ink-900">5.0 on Google</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { author: "Arul Vivek", text: "I cleaned my teeth two or three times in some other clinic. I felt more pain and got more bleeding. But in RN Dental Clinic I felt softly and no more bleeding. Good caring and have good facilities and more patient friendly.", date: "1 year ago" },
              { author: "Kichu Aki", text: "Exceptional dental care in Kollamkode. The doctor is very professional and the clinic is clean and well-equipped. I have never felt this comfortable before.", date: "11 months ago" },
              { author: "Babithah Gnanaraj", text: "Very patient-friendly environment. The staff makes sure you're comfortable at all times. Highly recommend RN Dental Clinic to everyone in Kollamkode and nearby areas.", date: "2 years ago" }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl border border-cream-200 shadow-md"
              >
                <div className="flex text-gold-500 mb-6"><Star fill="currentColor" size={12} /><Star fill="currentColor" size={12} /><Star fill="currentColor" size={12} /><Star fill="currentColor" size={12} /><Star fill="currentColor" size={12} /></div>
                <p className="text-ink-900 italic leading-relaxed mb-8 text-sm md:text-base font-semibold">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-ink-900 text-cream-50 rounded-full flex items-center justify-center font-bold text-xs shadow-lg">
                    {review.author[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-ink-900 text-sm tracking-tight">{review.author}</h5>
                    <p className="text-[10px] uppercase tracking-widest text-ink-900/50 font-bold">{review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-32 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-ink-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl relative">
            <div className="lg:w-2/5 p-12 md:p-20 flex flex-col justify-between relative z-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500 mb-6 block">Reservation</span>
                <h2 className="font-serif text-5xl text-cream-50 leading-tight mb-8">Ready for a Better <br /><span className="italic text-gold-500">Smile?</span></h2>
                <p className="text-cream-200/70 font-light text-lg mb-12">
                  Fill out the form and we'll contact you shortly to confirm your slot via WhatsApp or Call.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-cream-50">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"><Phone size={18} /></div>
                    <span>+91 91509 18630</span>
                  </div>
                  <div className="flex items-center gap-4 text-cream-50">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"><Clock size={18} /></div>
                    <span>Daily: 5:00 PM – 8:30 PM</span>
                  </div>
                  <div className="flex items-center gap-4 text-cream-50">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"><MapPin size={18} /></div>
                    <span className="text-sm">Kannanagam Junction, Kollamkode, TN</span>
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 border-2 border-ink-900 rounded-full bg-cream-100 overflow-hidden" />)}
                  </div>
                  <p className="text-xs text-cream-200">Join 30+ patients seen this week</p>
                </div>
              </div>
            </div>

            <div className="lg:w-3/5 bg-white p-8 md:p-20 relative z-10">
              <form onSubmit={handleBookingSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Your Full Name</label>
                    <input name="name" type="text" required placeholder="John Doe" className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none transition-all placeholder:text-ink-900/30 shadow-md" />
                  </motion.div>
                  <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Phone Number</label>
                    <input name="phone" type="tel" required placeholder="+91 XXXXX XXXXX" className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none transition-all placeholder:text-ink-900/30 shadow-md" />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Current Age</label>
                    <input name="age" type="number" required placeholder="e.g. 25" className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none transition-all placeholder:text-ink-900/30 shadow-md" />
                  </motion.div>
                  <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Your Place/Location</label>
                    <input name="place" type="text" required placeholder="Kollamkode" className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none transition-all placeholder:text-ink-900/30 shadow-md" />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Preferred Date</label>
                    <input name="date" type="date" required className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none transition-all shadow-md" />
                  </motion.div>
                  <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Preferred Time Slot</label>
                    <div className="relative">
                      <select name="time" required className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none appearance-none transition-all shadow-md">
                        <option value="">Select a time</option>
                        <option>5:00 PM – 5:30 PM</option>
                        <option>5:30 PM – 6:00 PM</option>
                        <option>6:00 PM – 6:30 PM</option>
                        <option>6:30 PM – 7:00 PM</option>
                        <option>7:00 PM – 7:30 PM</option>
                        <option>7:30 PM – 8:00 PM</option>
                        <option>8:00 PM – 8:30 PM</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-ink-900">
                        <ChevronRight size={18} className="rotate-90" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div whileFocus={{ y: -2 }} className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-black text-ink-900 underline decoration-gold-500/30">Medical Concern / Symptoms</label>
                  <textarea name="concern" required placeholder="Describe your tooth pain or treatment needed..." className="w-full bg-cream-50 border-2 border-ink-900 focus:border-gold-500 rounded-2xl px-6 py-5 focus:bg-white text-ink-900 font-bold outline-none transition-all h-32 resize-none placeholder:text-ink-900/30 shadow-md"></textarea>
                </motion.div>

                <motion.button 
                  type="submit" 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-5 bg-ink-900 text-white text-xs uppercase tracking-[0.2em] font-bold rounded-2xl flex items-center justify-center gap-4 hover:bg-gold-500 transition-all shadow-2xl shadow-ink-900/10"
                >
                  <Calendar size={18} />
                  Book Now via WhatsApp
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-20 bg-white border-t border-ink-900/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest text-ink-900/60 font-bold">RN Dental Clinic</span>
            <p className="text-sm font-serif italic text-ink-900 font-medium">Empathetic dental care for the families of Kollamkode and beyond.</p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest text-ink-900/60 font-bold">Precision Extraction</span>
            <p className="text-sm font-serif italic text-ink-900 font-medium">Expert pain-free surgery with advanced local anaesthesia.</p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest text-ink-900/60 font-bold">Ethics & Hygiene</span>
            <p className="text-sm font-serif italic text-ink-900 font-medium">100% sterile environment with one-use disposables.</p>
          </div>
          <div className="flex justify-start md:justify-end items-center">
            <motion.div 
              whileHover={{ scale: 1.1, backgroundColor: 'var(--color-ink-900)', color: 'white' }}
              className="w-14 h-14 border-2 border-ink-900 rounded-full flex items-center justify-center text-ink-900 transition-all cursor-pointer shadow-lg" 
              onClick={() => window.scrollTo({top:0, behavior:'smooth'})}
            >
              <ArrowRight size={20} className="-rotate-90" />
            </motion.div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-ink-900/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] uppercase tracking-[0.4em] text-ink-900 font-black">
            &copy; {new Date().getFullYear()} RN Dental &bull; Kollamkode, TN
          </div>
          <div className="flex gap-10 text-[10px] uppercase tracking-widest text-ink-900 font-bold">
             <a href="#" className="hover:text-gold-500 transition-colors border-b border-transparent hover:border-gold-500 pb-1">Privacy Policy</a>
             <a href="#" className="hover:text-gold-500 transition-colors border-b border-transparent hover:border-gold-500 pb-1">Emergency Care</a>
          </div>
        </div>
      </footer>

      {/* Sticky Call FAB for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <motion.a
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          href="https://wa.me/919150918630"
          target="_blank"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        >
          <MessageCircle fill="currentColor" />
        </motion.a>
      </div>
    </div>
  );
}

