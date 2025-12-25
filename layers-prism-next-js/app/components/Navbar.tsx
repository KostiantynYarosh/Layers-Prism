"use client"

import Link from 'next/link'
import { useCart } from './Cart'

function Navbar() {
    const { openCart } = useCart();

    return (
        <div className="flex justify-between select-none text-2xl pt-[2.7vh] text-brand-red">
            <div className="flex">
                <Link href="/" className="mr-10 ml-10 cursor-pointer">/Home</Link>
                <Link href="/collections" className="mr-10 cursor-pointer">/Collections</Link>
            </div>
            <div className="flex">
                <button onClick={openCart} className="mr-10 cursor-pointer">/Cart</button>
            </div>
        </div>
    )
}

export default Navbar