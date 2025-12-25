import Navbar from './components/Navbar'
import BackgroundMain from './components/BackgroundMain'
import BackgroundMainX from './components/BackgroundMainX'
import PrismaticFrameCarousel from './components/CollectionCarousel'
import PreviousCollections from './components/PreviousCollections'
import AboutUs from './components/AboutUs'
import Footer from './components/Footer'

export default function Home() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <BackgroundMainX/>
            <BackgroundMain/>
            <div className="absolute top-0 left-0 w-full z-10">
                <Navbar />
            </div>
            <div className='z-10 mt-[4%] justify-center'>
                <PrismaticFrameCarousel/>
                
            </div>
            <div className='z-10 mt-[12%]'>
                <PreviousCollections/>
            </div>
            <div className='z-20'>
                <Footer/>
            </div>
            
        </div>
    )
}