const Footer = () => {
    return (
        <div className="relative w-full pl-[4%] pr-[4%] text-white font-light text-2xl mb-[1%] ">
            {/* Background image */}
            <img 
                src="/assets/footer-background.svg" 
                alt="" 
                className="absolute inset-0 w-full h-auto object-cover -z-10"
            />
            
            {/* Content */}
            <div className="relative flex justify-between">
                <div className="flex-col mt-[6%]">
                    <div className="flex items-center cursor-pointer">
                        <img src="/assets/photos/footerX.svg" className="w-auto h-full pointer-events-none mt-0.5 mr-1 select-none" draggable="false"/>
                        Payment & Delivery
                    </div>
                    <div className="flex items-center cursor-pointer">
                        <img src="/assets/photos/footerX.svg" className="w-auto h-full pointer-events-none mt-0.5 mr-1 select-none" draggable="false"/>
                        Privacy Policy
                    </div>
                    <div className="flex items-center cursor-pointer">
                        <img src="/assets/photos/footerX.svg" className="w-auto h-full pointer-events-none mt-0.5 mr-1 select-none" draggable="false"/>
                        Returns & Exchanges
                    </div>
                    <div className="flex items-center cursor-pointer">
                        <img src="/assets/photos/footerX.svg" className="w-auto h-full pointer-events-none mt-0.5 mr-1 select-none" draggable="false"/>
                        Support
                    </div>
                </div>
                <div className="flex-col mt-[7%]">
                    <div className="uppercase">our social media</div>
                    <div className="flex justify-between ml-5 mr-5 mt-3" draggable="false">
                        <img src="/assets/photos/footerInst.svg" className="w-auto h-full mt-0.5 mr-1 cursor-pointer select-none" draggable="false"/>
                        <img src="/assets/photos/footerTelegram.svg" className="w-auto h-full mt-0.5 mr-1 cursor-pointer select-none" draggable="false"/>
                        <img src="/assets/photos/footerEmail.svg" className="w-auto h-full mt-0.5 mr-1 cursor-pointer select-none" draggable="false"/>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Footer;