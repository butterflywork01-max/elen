import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { ParallaxSection } from '../components/ui/ParallaxSection';

const MENU_CATEGORIES = ['Starters', 'Mains', 'Drinks', 'Desserts'];

const MOCK_ITEMS = {
    Starters: [
        { id: 1, name: 'Truffle Arancini', description: 'Crispy risotto balls, black truffle, parmesan foam', price: 18, image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800' },
        { id: 2, name: 'Wagyu Carpaccio', description: 'Thinly sliced A5 Wagyu, capers, mustard dressing', price: 24, image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?q=80&w=800' },
        { id: 3, name: 'Burrata & Fig', description: 'Fresh burrata, caramelized balsamic figs, pine nuts', price: 20, image: 'https://images.unsplash.com/photo-1563506973-107062dc7d3f?q=80&w=800' },
    ],
    Mains: [
        { id: 4, name: 'Pan-Seared Scallops', description: 'Cauliflower purée, crispy pancetta, sage butter', price: 34, image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=800' },
        { id: 5, name: 'Duck Confit', description: 'Slow-cooked duck leg, braised red cabbage, cherry glaze', price: 32, image: 'https://images.unsplash.com/photo-1669261053426-17b51d8b2d18?q=80&w=800' },
        { id: 6, name: 'Lobster Risotto', description: 'Arborio rice, saffron, half lobster tail, fresh herbs', price: 42, image: 'https://images.unsplash.com/photo-1594968155998-33306914569c?q=80&w=800' },
    ],
    Drinks: [
        { id: 7, name: 'Signature Old Fashioned', description: 'Smoked bourbon, maple syrup, orange bitters', price: 16, image: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?q=80&w=800' },
        { id: 8, name: 'Botanical Gin Tonic', description: 'Artisanal gin, rosemary, juniper berries, craft tonic', price: 14, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800' },
    ],
    Desserts: [
        { id: 9, name: 'Chocolate Fondant', description: 'Warm molten center, vanilla bean ice cream', price: 14, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800' },
        { id: 10, name: 'Lemon Basil Tart', description: 'Zesty lemon curd, basil meringue, shortbread crust', price: 12, image: 'https://images.unsplash.com/photo-1569430335805-728b12273187?q=80&w=800' },
    ]
};

export const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('Starters');
    const { addToCart } = useCart();

    return (
        <div className="pb-20">
            <ParallaxSection
                height="50vh"
                imgUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920"
                title="Seasonal Menu"
                subtitle="Taste the Season"
            />

            <div className="container mx-auto px-6 py-12">
                {/* Aesthetic Tabs */}
                <div className="flex flex-wrap justify-center gap-8 mb-16 px-4 py-6 border-b border-stone-800/50">
                    {MENU_CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`text-sm uppercase tracking-[0.2em] transition-all duration-500 relative pb-2 ${activeCategory === cat
                                    ? 'text-gold-400'
                                    : 'text-stone-500 hover:text-stone-300'
                                }`}
                        >
                            {cat}
                            {activeCategory === cat && (
                                <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-400" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, staggerChildren: 0.1 }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
                >
                    {MOCK_ITEMS[activeCategory].map(item => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative h-[300px] overflow-hidden mb-6 rounded-sm">
                                <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors z-10" />
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0" />
                            </div>
                            <div className="space-y-3 text-center">
                                <h3 className="text-2xl font-serif text-stone-200 group-hover:text-white transition-colors">{item.name}</h3>
                                <div className="w-8 h-[1px] bg-stone-800 mx-auto" />
                                <p className="text-stone-400 text-sm font-light">{item.description}</p>
                                <p className="text-gold-400 font-medium pt-2">${item.price}</p>
                                <Button
                                    onClick={() => addToCart(item)}
                                    variant="ghost"
                                    className="mt-2 text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    Add to Order
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}
