import Image from 'next/image';
import logo from '@/assets/logo.png';

const Navbar = () => {
    return (
        <div className="w-full bg-[#0F1012] border-b border-[#202124] text-white">
            <div className="container mx-auto min-h-[68px] px-5 flex flex-wrap items-center justify-between gap-4 py-4 sm:flex-nowrap sm:py-0">

                {/* Logo */}
                {/* Logo */}
                <div className="flex items-center gap-1.5 cursor-pointer">
                    <Image
                        src={logo}
                        alt="FITLOG"
                        className="w-[24px] h-[24px] object-contain"
                    />

                    <div className="text-[17px] font-black tracking-wider">
                        FITLOG
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex items-center justify-center gap-1 order-3 w-full sm:order-none sm:w-auto">
                    <div className="px-4 py-1.5 rounded-full bg-[#C4F82A]/10 text-[#C4F82A] text-[12px] font-medium cursor-pointer">
                        Workouts
                    </div>

                    <div className="px-4 py-1.5 rounded-full text-[#9CA0A6] hover:text-[#C4F82A] text-[12px] cursor-pointer transition-colors">
                        My Plan
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2 cursor-pointer">
                        <div className="text-[12px] text-[#D1D1D1]">
                            Plan
                        </div>

                        <div className="w-[18px] h-[18px] rounded-full bg-[#C4F82A] text-black flex items-center justify-center text-[10px] font-bold">
                            0
                        </div>
                    </div>

                    <div className="flex items-center gap-2 cursor-pointer">
                        <div className="text-[12px] text-[#9CA0A6]">
                            Saved
                        </div>

                        <div className="w-[18px] h-[18px] rounded-full border border-[#303136] text-[#9CA0A6] flex items-center justify-center text-[10px]">
                            0
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Navbar;