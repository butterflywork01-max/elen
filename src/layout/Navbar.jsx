import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
    const { toggleCart, cartCount } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Menu', path: '/menu' },
        { name: 'Book a Table', path: '/book' },
        { name: 'Our Story', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out border-b border-transparent",
                    isScrolled ? "bg-black/80 backdrop-blur-md py-4 border-white/10" : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="relative z-50 group">
                        <span className="text-2xl md:text-3xl font-serif text-stone-100 tracking-wider group-hover:text-gold-400 transition-colors">
                            ÉLAN
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(
                                    "text-sm uppercase tracking-widest transition-colors hover:text-gold-400 font-medium",
                                    location.pathname === link.path ? "text-gold-400" : "text-stone-300"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <button
                            onClick={toggleCart}
                            className="relative text-stone-100 hover:text-gold-400 transition-colors p-2"
                        >
                            <ShoppingBag size={24} />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 w-5 h-5 bg-gold-500 text-prime text-[10px] font-bold flex items-center justify-center rounded-full animate-pulse">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </nav>

                    <div className="flex items-center gap-4 md:hidden">
                        <button
                            onClick={toggleCart}
                            className="relative text-stone-100 hover:text-gold-400 transition-colors p-2"
                        >
                            <ShoppingBag size={24} />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 w-5 h-5 bg-gold-500 text-prime text-[10px] font-bold flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="text-stone-100 hover:text-gold-400 transition-colors p-2"
                        >
                            <Menu size={28} />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 min-h-screen bg-prime bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-900 to-black z-[60] flex flex-col justify-center items-center"
                    >
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="absolute top-6 right-6 text-stone-400 hover:text-white transition-colors"
                        >
                            <X size={32} />
                        </button>

                        <nav className="flex flex-col items-center gap-8 text-center">
                            {navLinks.map((link, idx) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                >
                                    <Link
                                        to={link.path}
                                        className="text-3xl font-serif text-stone-200 hover:text-gold-400 transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute bottom-12 text-stone-500 text-sm text-center"
                        >
                            <p>123 Culinary Ave, Food City</p>
                            <p>+1 (555) 123-4567</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
