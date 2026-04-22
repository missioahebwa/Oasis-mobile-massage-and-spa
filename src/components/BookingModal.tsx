import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, User, Mail, CheckCircle2, X } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { Service } from '../types';
import { TIME_SLOTS } from '../constants';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

interface BookingModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ service, isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });

  if (!service) return null;

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Booking Successful!', {
      description: `Your appointment for ${service.title} on ${selectedDate ? format(selectedDate, 'PPP') : ''} at ${selectedTime} is confirmed.`,
    });
    onClose();
    setStep(1);
    setSelectedTime(null);
    setFormData({ name: '', email: '' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-cream rounded-[40px] overflow-hidden shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-black/5 rounded-full transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-5 h-full min-h-[500px]">
              {/* Sidebar Info */}
              <div className="md:col-span-2 bg-brand-red p-8 text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-serif mb-4">{service.title}</h3>
                  <p className="text-white/80 text-sm mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 opacity-70" />
                      <span>{service.duration} Minutes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-serif">{service.price.toLocaleString()} UGX / ${service.usdPrice}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-60">
                    <span>Step {step} of 3</span>
                  </div>
                </div>
              </div>

              {/* Form Area */}
              <div className="md:col-span-3 p-8 flex flex-col">
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <h4 className="text-xl font-serif mb-4 text-brand-red">Select Date</h4>
                      <div className="bg-white rounded-2xl p-4 shadow-inner">
                        <DayPicker
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={{ before: new Date() }}
                          className="mx-auto"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!selectedDate}
                        className="btn-red w-full disabled:opacity-50"
                      >
                        Choose Time
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <h4 className="text-xl font-serif mb-4 text-brand-red">Select Time</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {TIME_SLOTS.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={cn(
                              "py-3 px-4 rounded-xl text-sm transition-all border",
                              selectedTime === time 
                                ? "bg-brand-red text-white border-brand-red" 
                                : "bg-white text-brand-ink border-black/5 hover:border-brand-red/30"
                            )}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-3 mt-auto pt-6">
                        <button type="button" onClick={handleBack} className="btn-outline-red flex-1">Back</button>
                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={!selectedTime}
                          className="btn-red flex-1 disabled:opacity-50"
                        >
                          Details
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <h4 className="text-xl font-serif mb-4 text-brand-red">Your Details</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest opacity-60">Full Name</label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                            <input
                              required
                              type="text"
                              value={formData.name}
                              onChange={e => setFormData({ ...formData, name: e.target.value })}
                              className="w-full bg-white border border-black/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                              placeholder="John Doe"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest opacity-60">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                            <input
                              required
                              type="email"
                              value={formData.email}
                              onChange={e => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-white border border-black/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-brand-red/5 p-4 rounded-2xl space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="opacity-60">Date</span>
                          <span>{selectedDate ? format(selectedDate, 'PPP') : ''}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-60">Time</span>
                          <span>{selectedTime}</span>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-auto pt-6">
                        <button type="button" onClick={handleBack} className="btn-outline-red flex-1">Back</button>
                        <button
                          type="submit"
                          className="btn-red flex-1"
                        >
                          Confirm Booking
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
