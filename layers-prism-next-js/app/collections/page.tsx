import Navbar from '../components/Navbar'
import BackgroundMain from '../components/BackgroundMain'
import CollectionsHeading from '../components/CollectionsHeading'

import Footer from '../components/Footer'
import Collections from '../components/Collections'

export default function Home() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <CollectionsHeading/>
            <BackgroundMain/>
            <div className="absolute top-0 left-0 w-full z-10">
                <Navbar />
            </div>
            <div className='z-20'>
                <Collections/>
                <Footer/>
            </div>
            
        </div>
    )
}