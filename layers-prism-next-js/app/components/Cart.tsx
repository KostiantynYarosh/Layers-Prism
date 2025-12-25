// components/Cart.tsx
"use client"

import { createContext, useContext, useState, ReactNode } from 'react';

type CartItem = {
    id: string;
    name: string;
    collection: string;
    size: string;
    price: string;
    priceUSD: number;
    priceUAH: number;
    image: string;
    quantity: number;
};

type CartContextType = {
    items: CartItem[];
    isOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: string, size: string) => void;
    updateQuantity: (id: string, size: string, delta: number) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within CartProvider');
    return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const openCart = () => setIsOpen(true);
    const closeCart = () => setIsOpen(false);

    const addItem = (item: Omit<CartItem, 'quantity'>) => {
        setItems(prev => {
            const existing = prev.find(i => i.id === item.id && i.size === item.size);
            if (existing) {
                return prev.map(i => 
                    i.id === item.id && i.size === item.size 
                        ? { ...i, quantity: i.quantity + 1 } 
                        : i
                );
            }
            return [...prev, { ...item, quantity: 1 }];
        });
        openCart();
    };

    const removeItem = (id: string, size: string) => {
        setItems(prev => prev.filter(i => !(i.id === id && i.size === size)));
    };

    const updateQuantity = (id: string, size: string, delta: number) => {
        setItems(prev => prev.map(i => {
            if (i.id === id && i.size === size) {
                const newQty = i.quantity + delta;
                return newQty > 0 ? { ...i, quantity: newQty } : i;
            }
            return i;
        }));
    };

    return (
        <CartContext.Provider value={{ items, isOpen, openCart, closeCart, addItem, removeItem, updateQuantity }}>
            {children}
            <CartPanel />
        </CartContext.Provider>
    );
};

const CartPanel = () => {
    const { items, isOpen, closeCart, removeItem, updateQuantity } = useCart();

    const totalUSD = items.reduce((sum, i) => sum + i.priceUSD * i.quantity, 0);
    const totalUAH = items.reduce((sum, i) => sum + i.priceUAH * i.quantity, 0);

    return (
        <>
            {/* Overlay */}
            <div 
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={closeCart}
            />
            
            {/* Panel */}
            <div className={`fixed top-0 right-0 h-full w-[550px] bg-white z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-light tracking-[0.5em] text-black">CART</h2>
                        <button onClick={closeCart} className="text-gray-500 hover:text-black cursor-pointer">
                            ESC
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto">
                        {items.length === 0 ? (
                            <p className="text-gray-500">Cart is empty</p>
                        ) : (
                            items.map((item) => (
                                <div key={`${item.id}-${item.size}`} className="flex gap-4 mb-6 pb-6 border-b border-gray-200">
                                    <img src={item.image} alt={item.name} className="w-24 h-28 object-cover" />
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <div>
                                                <h3 className="text-base text-black">{item.name}</h3>
                                                <p className="text-sm text-gray-500">{item.collection}</p>
                                                <p className="text-sm text-gray-500">Size: {item.size}</p>
                                                <p className="text-sm text-gray-600">{item.price}</p>
                                            </div>
                                            <button 
                                                onClick={() => removeItem(item.id, item.size)}
                                                className="text-gray-400 hover:text-black cursor-pointer h-fit"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3 mt-3 text-black">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.size, -1)}
                                                className="cursor-pointer hover:text-gray-600"
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.size, 1)}
                                                className="cursor-pointer hover:text-gray-600"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {items.length > 0 && (
                        <div className="pt-4 border-t border-gray-200">
                            <div className="flex justify-between mb-4 text-black">
                                <span className="tracking-wider">TOTAL PRICE</span>
                                <span>{totalUSD}$ / {totalUAH} ₴</span>
                            </div>
                            <button className="w-full py-3 border border-black text-black hover:bg-black hover:text-white transition-colors cursor-pointer">
                                ORDER
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default CartPanel;