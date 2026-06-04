import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { SERVICES, REVIEWS, HOTELS, SERVICE_AREAS } from './constants';
import { Service } from './types';
import ServiceCard from './components/ServiceCard';
import { Toaster } from 'sonner';
import { Flower2, MapPin, Phone, Instagram, Facebook, Mail, Menu, X, CheckCircle2, Star, Quote, Building2, MessageCircle } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAssistantPrompt, setShowAssistantPrompt] = useState(true);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 1.1]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBook = (service: Service) => {
    const phoneNumber = "256708635422";
    const message = encodeURIComponent(`Hello, I would like to book a ${service.title} session with Oasis Mobile Massage & Spa.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleGenericBook = () => {
    const phoneNumber = "256708635422";
    const message = encodeURIComponent(`Hello, I would like to book a Massage session with Oasis Mobile Massage & Spa.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleOpenChat = () => {
    try {
      // @ts-ignore
      if (window.botpress) {
        // @ts-ignore
        window.botpress.open();
      } else {
        // @ts-ignore
        window.botpressWebChat?.sendEvent({ type: 'show' });
      }
    } catch (e) {
      console.warn("Could not trigger Botpress API directly", e);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-center" />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-brand-cream/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative">
              <div className="w-11 h-11 border border-brand-red/20 rounded-full flex items-center justify-center transition-all duration-700 group-hover:border-brand-red group-hover:rotate-90">
                <Flower2 className="w-6 h-6 text-brand-red" />
              </div>
              <div className="absolute inset-0 bg-brand-red/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
            </div>
            <div className="flex flex-col -space-y-1.5">
              <span className="text-2xl font-serif tracking-tight text-brand-red">Oasis</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-ink/60 font-medium leading-none">Mobile Spa</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12">
            {['Services', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm uppercase tracking-[0.2em] font-medium hover:text-brand-red transition-colors"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={handleGenericBook}
              className="btn-red"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-brand-red" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-brand-cream flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Services', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-serif text-brand-red"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => {
                setIsMenuOpen(false);
                handleGenericBook();
              }}
              className="btn-red"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://www.bollywoodshaadis.com/img-scale/640/article-2017119060732767000.jpg"
            alt="Oasis Spa Atmosphere"
            className="w-full h-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
        </motion.div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl pt-20 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] mb-6 block opacity-80 drop-shadow-md">Premium 24/7 Wellness in Kampala</span>
            <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif font-bold mb-8 leading-tight drop-shadow-2xl">
              Oasis Mobile <br />
              <span className="italic font-normal">Massage & Spa</span>
            </h1>
            <p className="text-lg md:text-xl font-light mb-10 opacity-90 max-w-2xl mx-auto leading-relaxed">
              Premium therapeutic massage and spa treatments delivered directly to your home or office in Kampala.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-red w-full sm:w-auto"
              >
                Explore Services
              </button>
              <button 
                onClick={handleGenericBook}
                className="px-8 py-3 rounded-full border border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all w-full sm:w-auto"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-[1px] h-12 bg-white/30 mx-auto" />
        </motion.div>
      </header>

      {/* Stats/Intro */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16">
          <div className="text-center">
            <h3 className="text-4xl font-serif mb-2 text-brand-red">12+</h3>
            <p className="text-xs uppercase tracking-widest opacity-60">Years of Experience</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-serif mb-2 text-brand-red">4.9/5</h3>
            <div className="flex justify-center gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-brand-red text-brand-red" />
              ))}
            </div>
            <p className="text-xs uppercase tracking-widest opacity-60">Google Rating</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-serif mb-2 text-brand-red">100%</h3>
            <p className="text-xs uppercase tracking-widest opacity-60">Natural Products</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Our Offerings</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">Therapeutic Treatments</h2>
            <p className="max-w-2xl mx-auto text-brand-ink/60 leading-relaxed">
              From deep tissue recovery to rejuvenating facials, our treatments are 
              crafted to provide lasting benefits and immediate relaxation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ServiceCard service={service} onBook={handleBook} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Coverage Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Hotel Coverage</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">We Come To Your Hotel</h2>
            <p className="max-w-2xl mx-auto text-brand-ink/60 leading-relaxed">
              Experience premium wellness in the comfort of your hotel room. 
              We provide 24/7 mobile services to all major hotels in Kampala.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {HOTELS.map((hotel, index) => (
              <motion.div
                key={hotel}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-6 bg-brand-cream rounded-2xl border border-brand-red/5 hover:border-brand-red/20 transition-all group"
              >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-red shadow-sm group-hover:scale-110 transition-transform">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-brand-ink/80">{hotel}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Service Areas Section */}
      <section className="py-32 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Coverage Area</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">Mobile Service Areas</h2>
            <p className="max-w-2xl mx-auto text-brand-ink/60 leading-relaxed">
              We bring our premium spa services directly to your doorstep in all major residential and commercial hubs across Kampala.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SERVICE_AREAS.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-brand-red/5 hover:border-brand-red/20 transition-all group"
              >
                <div className="w-10 h-10 bg-brand-cream rounded-full flex items-center justify-center text-brand-red shadow-sm group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-brand-ink/80">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Service Areas Section */}
      <section className="py-32 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Coverage Area</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">Mobile Service Areas</h2>
            <p className="max-w-2xl mx-auto text-brand-ink/60 leading-relaxed">
              We bring our premium spa services directly to your doorstep in all major residential and commercial hubs across Kampala.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SERVICE_AREAS.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-brand-red/5 hover:border-brand-red/20 transition-all group"
              >
                <div className="w-10 h-10 bg-brand-cream rounded-full flex items-center justify-center text-brand-red shadow-sm group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-brand-ink/80">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Why Choose Us</span>
            <h2 className="text-5xl font-serif mb-8 leading-tight">The <span className="italic text-brand-red">Oasis Spa</span> Difference</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { title: '24/7 Availability', desc: 'We are available round the clock, including public holidays.' },
                { title: 'Professional Staff', desc: 'Our therapists are certified and highly experienced.' },
                { title: 'Mobile Convenience', desc: 'We bring the full spa experience to your home or hotel.' },
                { title: 'Premium Products', desc: 'We use only high-quality, organic oils and products.' }
              ].map((item, i) => (
                <div key={i} className="space-y-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-lg">{item.title}</h4>
                  <p className="text-sm text-brand-ink/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://i.pinimg.com/1200x/37/e9/64/37e964a2263041df8131c138f9219d79.jpg" 
              alt="Spa Experience" 
              className="rounded-[40px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-brand-red text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-3xl font-serif mb-1">100%</p>
              <p className="text-xs uppercase tracking-widest opacity-80">Satisfaction Guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                src="https://i.pinimg.com/736x/68/45/eb/6845ebce97163cd600e802e294bd045a.jpg"
                alt="Spa Detail"
                className="pill-image w-full"
                referrerPolicy="no-referrer"
              />
              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                src="https://i.pinimg.com/1200x/b5/c0/26/b5c0260c6926d7e1fede13874e479e34.jpg"
                alt="Massage"
                className="pill-image w-full mt-12"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl" />
          </div>
          
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Our Story</span>
            <h2 className="text-5xl font-serif mb-8 leading-tight">Bringing <span className="italic text-brand-red">Oasis Spa</span> <br />To Your Doorstep</h2>
            <div className="space-y-6 text-brand-ink/70 leading-relaxed">
              <p>
                Oasis Mobile Massage & Spa Kampala was founded to bring professional wellness directly to you. 
                We understand the hustle of Kampala life and aim to provide a sanctuary of peace wherever you are.
              </p>
              <p>
                Our therapists are not just practitioners; they are artisans of touch, 
                trained in ancient techniques and modern therapeutic practices to ensure 
                every session is transformative.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  'Certified Professional Therapists',
                  'Organic & Sustainable Products',
                  'Private & Tranquil Environment',
                  'Customized Treatment Plans'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-red mb-4 block">Testimonials</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-6">What Our Clients Say</h2>
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-brand-red text-brand-red" />
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-brand-cream p-8 rounded-[32px] relative"
              >
                <Quote className="absolute top-6 right-8 w-10 h-10 text-brand-red/10" />
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-red text-brand-red" />
                  ))}
                </div>
                <p className="text-brand-ink/70 italic mb-6 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-serif font-bold text-brand-red">{review.name}</span>
                  <span className="text-xs opacity-40 uppercase tracking-widest">{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-brand-red text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000" 
            alt="Texture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-serif mb-8">Ready to Start Your Journey?</h2>
          <p className="text-xl opacity-80 mb-12 font-light">
            Book your first session today and receive a complimentary aromatherapy upgrade.
          </p>
          <button 
            onClick={handleGenericBook}
            className="bg-white text-brand-red rounded-full px-12 py-4 text-lg font-medium hover:bg-brand-cream transition-all active:scale-95"
          >
            Book Your Session
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-brand-cream pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-brand-red/20 rounded-full flex items-center justify-center">
                  <Flower2 className="w-5 h-5 text-brand-red" />
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-xl font-serif tracking-tight text-brand-red">Oasis</span>
                  <span className="text-[8px] uppercase tracking-[0.3em] text-brand-ink/40 font-medium">Mobile Spa</span>
                </div>
              </div>
              <p className="text-sm text-brand-ink/60 leading-relaxed">
                Your mobile sanctuary for therapeutic massage and holistic wellness in Kampala. 
                Bringing relaxation to your doorstep 24/7.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white rounded-full hover:text-brand-red transition-colors shadow-sm">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-white rounded-full hover:text-brand-red transition-colors shadow-sm">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-widest mb-8 font-semibold text-brand-red">Quick Links</h4>
              <ul className="space-y-4 text-sm text-brand-ink/60">
                <li><a href="#services" className="hover:text-brand-red transition-colors">Services</a></li>
                <li><a href="#about" className="hover:text-brand-red transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-widest mb-8 font-semibold text-brand-red">Contact Us</h4>
              <ul className="space-y-4 text-sm text-brand-ink/60">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                  <span>Serving Kololo, Nakasero, Bugolobi, <br />Ntinda & all areas of Kampala</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-red shrink-0" />
                  <a href="https://wa.me/256708635422" target="_blank" className="hover:text-brand-red transition-colors">0708 635422</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brand-red shrink-0" />
                  <span>info@theoasiskampala.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-widest mb-8 font-semibold text-brand-red">Hours</h4>
              <ul className="space-y-4 text-sm text-brand-ink/60">
                <li className="flex justify-between">
                  <span>Mon - Sun</span>
                  <span>8am - 10pm</span>
                </li>
                <li className="flex justify-between italic text-xs">
                  <span>* Mobile services available daily</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-black/5 flex flex-col sm:flex-row justify-between gap-4 text-xs uppercase tracking-widest opacity-40">
            <span>&copy; {new Date().getFullYear()} Oasis Mobile Massage & Spa. All rights reserved.</span>
            <span>
              Designed by{' '}
              <a 
                href="https://wa.me/256747412427?text=Hello%20ML%20Media%20Agency%2C%20I%20saw%20the%20Oasis%20Mobile%20Massage%20website%20and%20I%20am%20interested%20in%20your%20digital%20marketing%20and%20web%20design%20services." 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-brand-red transition-colors underline decoration-dotted underline-offset-4"
              >
                ML Media Agency
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Botpress Assistant Indicator */}
      <AnimatePresence>
        {showAssistantPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              transition: {
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 1.5
              }
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ y: -4 }}
            className="fixed bottom-24 right-6 z-50 flex items-center gap-2 cursor-pointer select-none"
            onClick={handleOpenChat}
          >
            <div className="relative flex items-center justify-center">
              {/* Glowing aura */}
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-red/10 animate-ping opacity-75" />
              
              {/* Animated Pill Container */}
              <motion.div 
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="flex items-center gap-2.5 bg-white py-2.5 px-4 rounded-full shadow-[0_10px_25px_-5px_rgba(197,48,48,0.2)] border border-brand-red/10 cursor-pointer"
              >
                {/* Avatar / Linda visual */}
                <div className="relative w-8 h-8 rounded-full bg-brand-cream border border-brand-red/25 flex items-center justify-center shrink-0">
                  <span className="text-sm">🧘‍♀️</span>
                  <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-green-500 ring-2 ring-white animate-pulse" />
                </div>
                
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold tracking-wider text-brand-red uppercase">Assistant</span>
                  <span className="text-[13px] font-semibold text-brand-ink/90 leading-tight">Talk to Linda</span>
                </div>

                <div className="ml-1 w-6 h-6 rounded-full bg-brand-red/5 flex items-center justify-center text-brand-red hover:bg-brand-red/10 transition-colors">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            </div>

            {/* Dismiss Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowAssistantPrompt(false);
              }}
              className="w-5 h-5 bg-white/95 backdrop-blur rounded-full shadow-md border border-neutral-100 flex items-center justify-center text-brand-ink/40 hover:text-brand-ink/80 hover:scale-105 transition-all shrink-0"
              title="Dismiss"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
