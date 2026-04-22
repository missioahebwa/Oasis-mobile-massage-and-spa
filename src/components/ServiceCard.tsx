import React from 'react';
import { motion } from 'motion/react';
import { Service } from '../types';
import { Clock, ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onBook: (service: Service) => void;
}

export default function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="card-soft group h-full flex flex-col"
    >
      <div className="relative h-64 mb-8 overflow-hidden rounded-2xl">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium text-brand-red flex flex-col items-end">
          <span>{service.price.toLocaleString()} UGX</span>
          <span className="text-[10px] opacity-60">/ ${service.usdPrice}</span>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-red mb-3 opacity-60">
          <Clock className="w-3 h-3" />
          <span>{service.duration} Min</span>
        </div>
        
        <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
        <p className="text-brand-ink/60 text-sm leading-relaxed mb-8 flex-1">
          {service.description}
        </p>
        
        <button
          onClick={() => onBook(service)}
          className="flex items-center gap-2 text-brand-red font-medium group/btn"
        >
          <span className="border-b border-brand-red/30 pb-1 group-hover/btn:border-brand-red transition-all">
            Book Appointment
          </span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
