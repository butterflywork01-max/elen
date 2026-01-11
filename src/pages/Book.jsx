import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ParallaxSection } from '../components/ui/ParallaxSection';
import { CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Book = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({
        guests: 2,
        date: '',
        time: '19:00',
        name: '',
        email: '',
        phone: '',
        request: ''
    });

    const handleGuestChange = (d) => setFormData(p => ({ ...p, guests: Math.max(1, Math.min(20, p.guests + d)) }));

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    return (
        <div className="pb-20">
            <ParallaxSection
                imgUrl="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1920"
                title="Reservations"
                subtitle="Join Us"
                height="50vh"
            />

            <div className="container mx-auto px-6 py-24 max-w-4xl">
                <div className="bg-stone-900/30 p-12 border border-stone-800/50 backdrop-blur-sm shadow-2xl min-h-[600px] flex flex-col justify-center">
                    {isSuccess ? (
                        <div className="flex flex-col items-center justify-center text-center space-y-8 animate-fade-in-up">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-24 h-24 border border-gold-400 rounded-full flex items-center justify-center text-gold-400"
                            >
                                <CheckCircle size={48} />
                            </motion.div>
                            <div>
                                <h2 className="text-4xl font-serif text-white mb-2">Reservation Confirmed</h2>
                                <p className="text-stone-400">We look forward to hosting you, {formData.name}.</p>
                                <p className="text-stone-500 mt-2 text-sm">A confirmation email has been sent to {formData.email}.</p>
                            </div>
                            <Button onClick={() => setIsSuccess(false)} variant="ghost">Make Another Reservation</Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-12">
                            <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-6">
                                    <label className="text-xs uppercase tracking-widest text-gold-400">Date & Time</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            required
                                            name="date"
                                            type="date"
                                            onChange={handleChange}
                                            className="bg-transparent border-b border-stone-700 py-2 text-white focus:outline-none focus:border-gold-400 transition-colors w-full"
                                        />
                                        <select
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            className="bg-transparent border-b border-stone-700 py-2 text-white focus:outline-none focus:border-gold-400 transition-colors appearance-none w-full"
                                        >
                                            <option className="bg-prime" value="17:00">17:00</option>
                                            <option className="bg-prime" value="17:30">17:30</option>
                                            <option className="bg-prime" value="18:00">18:00</option>
                                            <option className="bg-prime" value="18:30">18:30</option>
                                            <option className="bg-prime" value="19:00">19:00</option>
                                            <option className="bg-prime" value="19:30">19:30</option>
                                            <option className="bg-prime" value="20:00">20:00</option>
                                            <option className="bg-prime" value="20:30">20:30</option>
                                            <option className="bg-prime" value="21:00">21:00</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs uppercase tracking-widest text-gold-400">Guests</label>
                                    <div className="flex items-center gap-6">
                                        <button type="button" onClick={() => handleGuestChange(-1)} className="text-stone-400 hover:text-white transition-colors"><ChevronLeft /></button>
                                        <span className="text-3xl font-serif text-white w-8 text-center">{formData.guests}</span>
                                        <button type="button" onClick={() => handleGuestChange(1)} className="text-stone-400 hover:text-white transition-colors"><ChevronRight /></button>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <label className="text-xs uppercase tracking-widest text-gold-400">Personal Details</label>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <input required name="name" onChange={handleChange} placeholder="Name" className="bg-transparent border-b border-stone-700 py-2 text-white focus:outline-none focus:border-gold-400 transition-colors placeholder:text-stone-600" />
                                    <input required name="email" type="email" onChange={handleChange} placeholder="Email" className="bg-transparent border-b border-stone-700 py-2 text-white focus:outline-none focus:border-gold-400 transition-colors placeholder:text-stone-600" />
                                    <input required name="phone" type="tel" onChange={handleChange} placeholder="Phone" className="bg-transparent border-b border-stone-700 py-2 text-white focus:outline-none focus:border-gold-400 transition-colors placeholder:text-stone-600" />
                                    <input name="request" onChange={handleChange} placeholder="Special Requests" className="bg-transparent border-b border-stone-700 py-2 text-white focus:outline-none focus:border-gold-400 transition-colors placeholder:text-stone-600" />
                                </div>
                            </div>

                            <div className="text-center pt-8">
                                <Button size="lg" className="min-w-[250px] rounded-sm" disabled={isSubmitting}>
                                    {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}
