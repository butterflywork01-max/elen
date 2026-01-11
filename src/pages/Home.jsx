import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { TextReveal } from '../components/ui/TextReveal';

export const Home = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <div className="pb-20" ref={containerRef}>
            {/* Cinematic Hero */}
            <div className="relative h-screen flex items-center justify-center overflow-hidden -mt-24">
                {/* Background with Parallax */}
                <motion.div style={{ y }} className="absolute inset-0 z-0">
                    {/* Reduced overlay opacity from 30% to 20% for better visibility */}
                    <div className="absolute inset-0 bg-[#121110]/20 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-100"
                        alt="Restaurant Atmosphere"
                    />
                </motion.div>

                <motion.div style={{ y: textY }} className="relative z-20 text-center px-4 max-w-7xl mx-auto flex flex-col items-center">
                    <motion.span
                        initial={{ opacity: 0, letterSpacing: "1em" }}
                        animate={{ opacity: 1, letterSpacing: "0.3em" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="block text-stone-200 text-xs md:text-sm uppercase font-light mb-8"
                    >
                        Est. MMXIV
                    </motion.span>

                    <h1 className="text-7xl md:text-9xl font-serif text-[#e6e4e0] mb-8 leading-[0.85] tracking-tight drop-shadow-2xl">
                        <span className="block italic font-light opacity-90">The Art of</span>
                        <span className="block font-normal">Savoring</span>
                    </h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12"
                    >
                        <Link to="/menu">
                            <Button variant="outline" className="min-w-[180px] rounded-sm text-sm tracking-widest border-stone-200 text-stone-200 hover:bg-stone-200 hover:text-prime hover:border-stone-200 transition-all duration-500 bg-black/20 backdrop-blur-sm">
                                DISCOVER MENU
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Aesthetic Spacer */}
            <div className="py-24 flex justify-center">
                <div className="h-24 w-[1px] bg-gradient-to-b from-transparent via-gold-400 to-transparent opacity-50"></div>
            </div>

            {/* Content Section */}
            <section className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-2 gap-24 items-center">
                    <div className="space-y-12">
                        <TextReveal className="text-gold-400 text-xs uppercase tracking-[0.3em]">Our Philosophy</TextReveal>
                        <h2 className="text-4xl md:text-6xl font-serif text-stone-200 leading-[1.1]">
                            Timeless flavors, <br />
                            <span className="italic text-gold-400 font-light">modern gaze.</span>
                        </h2>
                        <p className="text-stone-300 text-lg leading-relaxed font-light font-sans max-w-md">
                            Immerse yourself in a culinary narrative where every ingredient is a character and every dish is a plot twist. We curate silence, shadow, and taste.
                        </p>
                        <Link to="/about">
                            <span className="inline-block border-b border-gold-400 pb-1 text-gold-400 text-sm tracking-widest hover:text-white hover:border-white transition-colors cursor-pointer">
                                READ THE JOURNAL
                            </span>
                        </Link>
                    </div>
                    <div className="relative px-8 md:px-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative z-10"
                        >
                            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000" alt="Dish" className="w-full aspect-[3/4] object-cover rounded-sm grayscale-[10%] contrast-110 hover:grayscale-0 transition-all duration-1000 shadow-2xl" />
                        </motion.div>
                        <div className="absolute top-10 -right-10 w-full h-full border border-stone-800 -z-0 hidden md:block" />
                    </div>
                </div>
            </section>

            {/* Parallax Image Strip */}
            <section className="py-32">
                <div className="relative h-[60vh] overflow-hidden">
                    <motion.div style={{ y }} className="absolute inset-0">
                        <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" />
                    </motion.div>
                    <div className="absolute inset-0 flex items-center justify-center bg-prime/20">
                        <h2 className="text-[10vw] font-serif text-[#e8e6e1] opacity-90 italic mix-blend-overlay">ATMOSPHERE</h2>
                    </div>
                </div>
            </section>
        </div>
    )
}
