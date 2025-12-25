import Link from 'next/link'

const COLLECTIONS = [
    {
        id: 1,
        name: "WINTER-2025",
        slug: "winter-2025",
        image: "/assets/photos/winter2025scarf.png",
    },
    {
        id: 2,
        name: "AUTUMN-2025",
        slug: "autumn-2025",
        image: "/assets/photos/autumn2025shirt.png",
    },
    {
        id: 3,
        name: "JEWELRY-2025",
        slug: "jewelry-2025",
        image: "/assets/photos/jewelry2025.png",
    }
];

const PreviousCollections = () => {
    return (
        <div className="flex flex-col items-center w-full -mt-[1%]">
            <div className="flex gap-[2%] w-[80%] justify-between">
                {COLLECTIONS.map((collection) => (
                    
                        <div key={collection.id} className="flex flex-col items-start cursor-pointer w-[30%]">
                            <Link href={`/collections#${collection.slug}`}>
                            <div className="w-full aspect-3/4">
                                <img 
                                    src={collection.image} 
                                    alt={collection.name} 
                                    className="w-full h-full object-cover select-none hover:brightness-107 transition-all" draggable="false"
                                />
                            </div>
                            <span className="mt-3 font-light text-lg tracking-widest ml-[14%]">
                                {collection.name}
                            </span>
                            </Link>
                        </div>
                    
                ))}
            </div>
            
            <div className="mt-7 flex flex-col items-center">
                <div className="w-48 h-px bg-white/50 mb-2"></div>
                <img src="/assets/photos/greyLine.png" alt="Line" className="w-40 opacity-70"/>
                <Link href="/collections">
                    <span className="font-light text-base tracking-wider opacity-70 cursor-pointer hover:opacity-100 transition-opacity" >
                        all collections
                    </span>
                </Link>
            </div>
        </div>
    );
};

export default PreviousCollections;