"use client";
import { useRouter } from 'next/navigation';

const COLLECTIONS = [
    {
        id: 1,
        name: "WINTER-2025",
        slug: "winter-2025",
        image: "/assets/photos/winter2025scarf.png",
        items: [
            { id: "11", name: "GREY SCARF", price: "99.99 EUR", image: "/assets/photos/winter2025scarf.png", slug: "grey-scarf"},
            { id: "12", name: "GREY SCARF", price: "99.99 EUR", image: "/assets/photos/winter2025scarf.png", slug: "grey-scarf" },
            { id: "13", name: "GREY SCARF", price: "99.99 EUR", image: "/assets/photos/winter2025scarf.png", slug: "grey-scarf" },
            { id: "14", name: "GREY SCARF", price: "99.99 EUR", image: "/assets/photos/winter2025scarf.png", slug: "grey-scarf" }
        ]
    },
    {
        id: 2,
        name: "AUTUMN-2025",
        slug: "autumn-2025",
        image: "/assets/photos/autumn2025shirt.png",
        items: [
            { id: "21", name: "crimson-jacket", price: "99.99 EUR", image: "/assets/photos/autumn2025shirt.png", slug: "crimson-jacket" },
            { id: "22", name: "crimson-jacket", price: "99.99 EUR", image: "/assets/photos/autumn2025shirt.png", slug: "crimson-jacket" },
            { id: "23", name: "crimson-jacket", price: "99.99 EUR", image: "/assets/photos/autumn2025shirt.png", slug: "crimson-jacket" },
            { id: "24", name: "crimson-jacket", price: "99.99 EUR", image: "/assets/photos/autumn2025shirt.png", slug: "crimson-jacket" }
        ]
    },
    {
        id: 3,
        name: "JEWELRY-2025",
        slug: "jewelry-2025",
        image: "/assets/photos/jewelry2025.png",
        items: [
            { id: "31", name: "MALE RINGS", price: "99.99 EUR", image: "/assets/photos/jewelry2025.png", slug: "male-rings" },
            { id: "32", name: "MALE RINGS", price: "99.99 EUR", image: "/assets/photos/jewelry2025.png", slug: "male-rings" },
            { id: "33", name: "MALE RINGS", price: "99.99 EUR", image: "/assets/photos/jewelry2025.png", slug: "male-rings" },
            { id: "34", name: "MALE RINGS", price: "99.99 EUR", image: "/assets/photos/jewelry2025.png", slug: "male-rings" }
        ]
    }
];

const Collections = () => {
    const router = useRouter();

    const handleItemClick = (collection: string, name: string) => {
        router.push(`/${collection}/${name}`);
    };

    return (
        <div className="flex flex-col items-center w-full gap-16 py-12 mt-[2%]">
            {COLLECTIONS.map((collection, index) => (
                <div id={collection.slug} key={collection.id} className="w-full flex flex-col items-center -mt-[9%] ">
                    <h2 className="text-xl font-light tracking-[0.4em] mb-4 ml-[3%] select-none">{collection.name}</h2>
                    
                    <div className="flex flex-wrap gap-6 justify-center w-[80%] px-8">
                        {collection.items.map((item, itemIndex) => (
                            <div 
                                key={itemIndex} 
                                className="flex flex-col w-[23%] cursor-pointer hover:brightness-107 transition-all hover:scale-102"
                                onClick={() => handleItemClick(collection.slug, item.slug)}
                            > 
                                <img 
                                    src={item.image} 
                                    alt={item.name}
                                    className="w-full object-cover select-none" 
                                    draggable="false"
                                />
                                <div className="ml-[15%] -mt-[2%]">
                                    <p className="mt-3 text-base tracking-wider">{item.name}</p>
                                    <p className="text-xs tracking-wider opacity-70">{item.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {index < COLLECTIONS.length - 1 && (
                        <div className="mt-12 w-full">
                            <img src="/assets/collection-grey-line.svg" alt="Divider" className="w-full"/>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Collections;