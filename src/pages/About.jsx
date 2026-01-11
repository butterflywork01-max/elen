import { motion } from 'framer-motion';
import { ParallaxSection } from '../components/ui/ParallaxSection';

export const About = () => {
    return (
        <div className="pb-20">
            <ParallaxSection
                imgUrl="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1920"
                title="Our Narrative"
                subtitle="Est. 2014"
            />

            <div className="container mx-auto px-6 max-w-5xl">
                {/* Philosophy */}
                <section className="py-24 grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="text-3xl md:text-5xl font-serif text-stone-200">The Alchemist's <span className="italic text-gold-400">Kitchen</span></h2>
                        <p className="text-stone-400 leading-loose text-lg font-light">
                            ÉLAN was born from a desire to strip away the unnecessary and focus on the essential: pure, unadulterated flavor. We work directly with local farmers and artisans to source ingredients at their peak, treating them with the respect they deserve.
                        </p>
                        <p className="text-stone-400 leading-loose text-lg font-light">
                            Our kitchen is a laboratory of taste, where classic French techniques are reimagined through a modern lens, resulting in dishes that are at once familiar and surprisingly new.
                        </p>
                    </div>
                    <div className="relative pl-12 pt-12">
                        <div className="absolute top-0 left-0 w-full h-full border border-stone-800 -z-10" />
                        <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1000" className="w-full h-[500px] object-cover rounded-sm grayscale-[20%]" alt="Chef plating" />
                    </div>
                </section>

                {/* Big Insert */}
                <div className="py-12">
                    <ParallaxSection
                        height="40vh"
                        imgUrl="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1920"
                        title=""
                        overlayOpacity={0.2}
                    />
                </div>

                {/* Chef */}
                <section className="py-24 grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 relative pr-12 pb-12">
                        <div className="absolute bottom-0 right-0 w-full h-full bg-stone-900 -z-10" />
                        <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1000" className="w-full h-[600px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-1000" alt="Executive Chef" />
                    </div>
                    <div className="order-1 md:order-2 space-y-8">
                        <span className="text-gold-400 uppercase tracking-widest text-xs font-medium">Head Chef</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-stone-200">Adrian Verre</h2>
                        <div className="w-12 h-[1px] bg-stone-700" />
                        <p className="text-stone-400 leading-loose text-lg font-light">
                            With over 15 years in Michelin-starred establishments across Europe and Asia, Chef Verre brings a global perspective to ÉLAN's menu. His obsession with detail and texture creates a dining experience that challenges and delights the palate.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    )
}
