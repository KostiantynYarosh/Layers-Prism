"use client"
import PreviousCollections from '../../components/PreviousCollections'
import Footer from '../../components/Footer'
import Navbar from '../../components/Navbar'
import { useCart } from '../../components/Cart'
import { use, useState } from 'react';

const PRODUCTS: Record<string, { 
    name: string; 
    price: string; 
    priceUSD: number;
    priceUAH: number;
    description: string;
    images: string[];
    sideImages: string[];
    collection: string;
}> = {
    "grey-scarf": {
        name: "GREY SCARF", 
        price: "75 $ / 3200 ₴",
        priceUSD: 75,
        priceUAH: 3200,
        description: "Warm winter scarf...", 
        images: ["/assets/photos/winter2025scarf1.png", "/assets/photos/winter2025scarf2.png"],
        sideImages: ["/assets/photos/winter2025scarf-left.png", "/assets/photos/winter2025scarf-right.png"],
        collection: "WINTER 2025"
    },
    "crimson-jacket": { 
        name: "DESERT T-SHIRT", 
        price: "99 $ / 4100 ₴",
        priceUSD: 99,
        priceUAH: 4100,
        description: "Cotton t-shirt...",
        images: ["/assets/photos/autumn2025shirt.png", "/assets/photos/autumn2025shirt2.png"],
        sideImages: ["/assets/photos/winter2025scarf-left.png", "/assets/photos/winter2025scarf-right.png"],
        collection: "AUTUMN 2025"
    },
    "male-rings": { 
        name: "MALE RINGS", 
        price: "99 $ / 4100 ₴",
        priceUSD: 99,
        priceUAH: 4100,
        description: "Stylish male rings...",
        images: ["/assets/photos/jewelry2025.png", "/assets/photos/jewelry20252.png"],
        sideImages: ["/assets/photos/winter2025scarf-left.png", "/assets/photos/winter2025scarf-right.png"],
        collection: "JEWELRY 2025"
    },
};

const sizes = ['S', 'M', 'L', 'XL'];

export default function ProductPage({ params }: { params: Promise<{ collection: string; name: string }> }) {
    const { collection, name } = use(params);
    const product = PRODUCTS[name];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedSize, setSelectedSize] = useState('M');
    const { addItem } = useCart();

    if (!product) {
        return <div>Product not found</div>;
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
    };

    const handleAddToCart = () => {
        addItem({
            id: name,
            name: product.name,
            collection: product.collection,
            size: selectedSize,
            price: product.price,
            priceUSD: product.priceUSD,
            priceUAH: product.priceUAH,
            image: product.images[0]
        });
    };

    return (
        <div className='w-full h-full'>
            <div className="w-full bg-linear-to-b from-brand-black to-[#1F1F1F]">
                <Navbar/>
                <div className='w-full flex justify-center text-brand-red text-3xl font-light tracking-[0.6em] mt-[3%]'>
                    {product.name}
                </div>
                <div className='w-full flex justify-between'>
                    <div className='w-lg h-160 select-none flex items-end justify-end'>
                        <img src={product.sideImages[0]} alt="" className="max-h-full max-w-full object-contain select-none pointer-events-none" />
                    </div>
                    <div className='w-3xl h-160 flex justify-center items-center relative select-none'>
                        <img src={product.images[currentIndex]} alt="" className="max-h-full max-w-full object-contain select-none pointer-events-none pt-3" />
                        
                        <button 
                            onClick={prevSlide} 
                            className="absolute left-4 cursor-pointer w-6 opacity-70 hover:opacity-100 transition-opacity duration-300">
                            <img src="/assets/collection-preview-arrow-left.svg" alt="Prev" className="w-full invert select-none pointer-events-none" />
                        </button>
                        
                        <button 
                            onClick={nextSlide} 
                            className="absolute right-4 cursor-pointer w-6 opacity-70 hover:opacity-100 transition-opacity duration-300">
                            <img src="/assets/collection-preview-arrow-right.svg" alt="Next" className="w-full invert select-none pointer-events-none" />
                        </button>
                    </div>
                    <div className='w-lg h-160 select-none flex items-end justify-start'>
                        <img src={product.sideImages[1]} alt="" className="max-h-full max-w-full object-contain select-none pointer-events-none" />
                    </div>
                </div>
            </div>
            
            {/* Product Info Block */}
            <div className="w-full flex justify-center pt-3">
                <div className="flex justify-between w-full max-w-2xl text-black px-6">
                    <div>
                        <p className="text-base text-gray-600">2026 Collection (Limited Edition)</p>
                        <h2 className="text-xl">{product.name}</h2>
                        <p className="text-gray-600">{product.price}</p>
                        
                        <div className="mt-6 text-base text-gray-600">
                            <p>Sizes:</p>
                            <p>1.65 &lt; M</p>
                            <p>1.7+ L</p>
                            <p>1.8+ XL</p>
                        </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                        <div className="flex gap-2 text-base">
                            <span className="text-gray-600">Size</span>
                            {sizes.map((size) => (
                                <button 
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`cursor-pointer ${selectedSize === size ? 'text-brand-red' : 'text-black'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        
                        <button 
                            onClick={handleAddToCart}
                            className="mt-3 px-9 py-2 border border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                        >
                            ADD
                        </button>
                    </div>
                </div>
            </div>
            <div className='font-light tracking-[0.2em] ml-40 mt-40 text-xl'>
                OUR OTHER PRODUCTS
            </div>
            <PreviousCollections/>
            <Footer/>
        </div>
    );
}