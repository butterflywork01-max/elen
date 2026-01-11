import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-stone-950 border-t border-stone-900 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <Link to="/" className="text-3xl font-serif text-white block mb-6">ÉLAN</Link>
                        <p className="text-stone-400 max-w-sm mb-6">
                            Experience the art of dining with our award-winning innovative cuisine and immersive atmosphere.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:bg-gold-500 hover:text-prime hover:border-gold-500 transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'Menu', 'Book a Table', 'Our Story', 'Careers'].map(item => (
                                <li key={item}>
                                    <Link to="/" className="text-stone-400 hover:text-gold-400 transition-colors text-sm uppercase tracking-wider">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Contact</h4>
                        <ul className="space-y-4 text-stone-400 text-sm">
                            <li>123 Culinary Avenue<br />Metropolis, NY 10012</li>
                            <li>+1 (212) 555-0123</li>
                            <li>reservations@elan.com</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center text-stone-600 text-sm">
                    <p>&copy; 2024 ÉLAN Restaurant. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-stone-400">Privacy Policy</a>
                        <a href="#" className="hover:text-stone-400">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
