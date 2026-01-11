import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextReveal } from './TextReveal';

export const ParallaxSection = ({
    imgUrl,
    title,
    subtitle,
    height = "60vh",
    overlayOpacity = 0.3
}) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section
            ref={ref}
            className="relative flex items-center justify-center overflow-hidden"
            style={{ height: height }}
        >
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-black z-10"
                    style={{ opacity: overlayOpacity }}
                />
                <img
                    src={imgUrl}
                    className="w-full h-full object-cover"
                    alt="Background"
                />
            </motion.div>

            <motion.div
                style={{ opacity }}
                className="relative z-20 text-center px-6 max-w-4xl"
            >
                {subtitle && (
                    <div className="mb-4 overflow-hidden">
                        <motion.p
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-gold-400 text-sm tracking-[0.2em] uppercase font-medium"
                        >
                            {subtitle}
                        </motion.p>
                    </div>
                )}
                <div className="overflow-hidden">
                    <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight drop-shadow-xl">
                        <TextReveal>{title}</TextReveal>
                    </h1>
                </div>
            </motion.div>
        </section>
    )
}
