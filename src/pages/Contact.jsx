import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ParallaxSection } from '../components/ui/ParallaxSection';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';

export const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    return (
        <div className="pb-20">
            <ParallaxSection
                imgUrl="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920"
                title="Get in Touch"
                subtitle="Conversations"
                height="50vh"
            />

            <div className="container mx-auto px-6 py-24 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-3xl font-serif text-stone-200 mb-12">Contact Information</h2>
                        <div className="space-y-12">
                            <div className="flex gap-6 items-start group">
                                <div className="p-4 border border-stone-800 rounded-full text-gold-400 group-hover:border-gold-400 transition-colors">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium text-lg mb-2">Location</h3>
                                    <p className="text-stone-400 font-light">123 Culinary Avenue<br />Metropolis, NY 10012</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start group">
                                <div className="p-4 border border-stone-800 rounded-full text-gold-400 group-hover:border-gold-400 transition-colors">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium text-lg mb-2">Phone</h3>
                                    <p className="text-stone-400 font-light">+1 (212) 555-0123</p>
                                    <p className="text-stone-500 text-sm mt-1">Mon-Fri from 8am to 5pm</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start group">
                                <div className="p-4 border border-stone-800 rounded-full text-gold-400 group-hover:border-gold-400 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium text-lg mb-2">Email</h3>
                                    <p className="text-stone-400 font-light">reservations@elan.com</p>
                                    <p className="text-stone-500 font-light">press@elan.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-stone-900/30 p-10 rounded-sm border border-stone-800/50 backdrop-blur-sm">
                        {isSuccess ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="w-20 h-20 border border-gold-400 rounded-full flex items-center justify-center mb-8 text-gold-400">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 className="text-3xl font-serif text-stone-200 mb-4">Message Sent</h3>
                                <p className="text-stone-400 font-light mb-8">We'll get back to you shortly.</p>
                                <Button onClick={() => setIsSuccess(false)} variant="ghost">Send Another</Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <h3 className="text-3xl font-serif text-stone-200 mb-8">Send a Message</h3>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-stone-500">Name</label>
                                        <input required type="text" className="w-full bg-transparent border-b border-stone-800 py-3 text-stone-200 focus:outline-none focus:border-gold-400 transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-stone-500">Email</label>
                                        <input required type="email" className="w-full bg-transparent border-b border-stone-800 py-3 text-stone-200 focus:outline-none focus:border-gold-400 transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500">Subject</label>
                                    <select className="w-full bg-transparent border-b border-stone-800 py-3 text-stone-200 focus:outline-none focus:border-gold-400 transition-colors appearance-none">
                                        <option className="bg-prime">General Inquiry</option>
                                        <option className="bg-prime">Private Events</option>
                                        <option className="bg-prime">Press</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500">Message</label>
                                    <textarea required rows="4" className="w-full bg-transparent border-b border-stone-800 py-3 text-stone-200 focus:outline-none focus:border-gold-400 transition-colors resize-none"></textarea>
                                </div>
                                <Button className="w-full rounded-sm" disabled={isSubmitting}>
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
