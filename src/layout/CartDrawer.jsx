import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useState } from 'react';

export const CartDrawer = () => {
    const { isCartOpen, toggleCart, cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
    const [isOrdering, setIsOrdering] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleCheckout = () => {
        setIsOrdering(true);
        // Simulate API call
        setTimeout(() => {
            setIsOrdering(false);
            setIsSuccess(true);
            setTimeout(() => {
                clearCart();
                setIsSuccess(false);
                toggleCart();
            }, 3000);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-stone-900 border-l border-stone-800 z-50 shadow-2xl flex flex-col"
                    >
                        <div className="p-6 border-b border-stone-800 flex justify-between items-center bg-stone-900/50 backdrop-blur-md sticky top-0">
                            <h2 className="text-2xl font-serif text-gold-400">Your Order</h2>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-stone-800 rounded-full transition-colors text-stone-400 hover:text-white"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {isSuccess ? (
                                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-20 h-20 bg-green-900/30 rounded-full flex items-center justify-center text-green-500"
                                    >
                                        <CheckCircle size={40} />
                                    </motion.div>
                                    <h3 className="text-2xl font-serif text-white">Order Confirmed!</h3>
                                    <p className="text-stone-400">Your order has been sent to the kitchen.</p>
                                </div>
                            ) : cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-stone-500 space-y-4">
                                    <div className="w-16 h-16 border-2 border-stone-700 rounded-full flex items-center justify-center border-dashed">
                                        <span className="text-2xl">🍽️</span>
                                    </div>
                                    <p>Your cart is empty</p>
                                    <Button variant="outline" onClick={toggleCart}>Browse Menu</Button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        className="flex gap-4 p-4 rounded-xl bg-stone-800/50 border border-stone-800"
                                    >
                                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-stone-700 shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-medium text-stone-100">{item.name}</h4>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-stone-500 hover:text-red-400 transition-colors p-1"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <p className="text-gold-400 text-sm mb-3">${item.price}</p>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="p-1 hover:bg-stone-700 rounded text-stone-300"
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="w-6 text-center font-medium text-stone-200">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, +1)}
                                                    className="p-1 hover:bg-stone-700 rounded text-stone-300"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {!isSuccess && cart.length > 0 && (
                            <div className="p-6 border-t border-stone-800 bg-stone-900 sticky bottom-0">
                                <div className="flex justify-between items-center mb-6 text-lg font-medium text-stone-100">
                                    <span>Total</span>
                                    <span className="text-gold-400">${cartTotal.toFixed(2)}</span>
                                </div>
                                <Button
                                    className="w-full"
                                    size="lg"
                                    onClick={handleCheckout}
                                    disabled={isOrdering}
                                >
                                    {isOrdering ? 'Processing...' : 'Place Order'}
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
