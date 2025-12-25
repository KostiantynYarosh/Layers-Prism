"use client"

import React, { useState } from 'react';
import Link from 'next/link';

const ITEMS = [
  {
    id: 2,
    slug: "crimson-jacket",
    collection: "winter-2026",
    name: "Crimson jacket",
    price: "60 $ / 2500 ₴",
    image1: "/assets/photos/previewTyler1.png",
    image2: "/assets/photos/previewTyler2.png",
    image3: "/assets/photos/previewTyler3.png",

  },
  {
    id: 3,
    slug: "void-coat",
    collection: "winter-2026",
    name: "Void Coat",
    price: "120 $ / 5000 ₴",
    image1: "/assets/photos/previewCoat1.png",
    image2: "/assets/photos/previewCoat2.png",
    image3: "/assets/photos/previewCoat3.png",
  },
  {
    id: 1,
    slug: "prismatic-white-hoodie",
    collection: "winter-2026",
    name: "Prismatic white hoodie",
    price: "75 $ / 3200 ₴",
    image1: "/assets/photos/preview1.png",
    image2: "/assets/photos/preview2.png",
    image3: "/assets/photos/preview3.png",
  }
];

const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? ITEMS.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === ITEMS.length - 1 ? 0 : prev + 1));
    };

    const currentItem = ITEMS[currentIndex];

    return (
        <div className="w-full flex justify-center select-none">
            <div className='w-[69%]'>   
                <div className="relative z-20">
                    
                    <img src="/assets/collection-preview.svg" alt="Frame" className="z-10 w-full pointer-events-none"/>
                    <div className="absolute top-0 left-0 right-0 h-full flex justify-between z-20 px-13">
                        <img src={currentItem.image1} alt={currentItem.name} className="w-auto h-full pointer-events-none"/>
                        <img src={currentItem.image3} alt={currentItem.name} className="w-auto h-full pointer-events-none"/>
                    </div>
                    <div className="absolute top-0 left-0 right-0 w-full h-full flex justify-center z-30 px-13 mt-[1%] font-light text-2xl tracking-widest pointer-events-none">
                        2026 COLLECTION (Limited Edition)
                    </div>
                    <img src="/assets/collection-preview-middle-layer.svg" alt="Tf" className="absolute top-0 left-0 w-full h-full z-30 object-cover"/>
                    <div className="absolute top-0 left-0 right-0 h-full flex justify-center z-40">
                        <img src={currentItem.image2} alt={currentItem.name} className="w-auto h-full pointer-events-none"/>
                    </div>
                    <div className="absolute top-0 left-0 right-0 h-full flex justify-between z-50 px-4">
                        <button 
                            onClick={prevSlide} className="pointer-events-auto cursor-pointer focus:outline-none z-30 w-[1.5%] min-w-5 opacity-70 hover:opacity-100 transition-opacity duration-300">
                            <img src="/assets/collection-preview-arrow-left.svg" alt="Prev" className="w-full drop-shadow-md" />
                        </button>
                        
                        <button 
                            onClick={nextSlide} className="pointer-events-auto cursor-pointer focus:outline-none z-30 w-[1.5%] min-w-5 opacity-70 hover:opacity-100 transition-opacity duration-300">
                            <img src="/assets/collection-preview-arrow-right.svg" alt="Next" className="w-full drop-shadow-md" />
                        </button>
                    </div>
                </div>
                
                <div className="relative z-30 -mt-[0.2%] bg-white">
                    <img src="/assets/collection-preview-bottom.svg" alt="Frame" className="w-full pointer-events-none"/>
                    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                        <Link href={`/${currentItem.collection}/${currentItem.slug}`} className="hover:opacity-80 transition-opacity text-center">
                            <div className='font-light text-[clamp(0.8rem,2vw,1.5rem)] leading-tight'>
                                {currentItem.name}
                            </div>
                            <div className='font-light text-[clamp(0.6rem,1.5vw,1.125rem)] opacity-65'>
                                {currentItem.price}
                            </div>
                        </Link>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default Carousel;