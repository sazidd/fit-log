import Image from 'next/image';
import logo from '@/assets/logo.png';

const Footer = () => {
    return (
        <footer className="w-full bg-[#0F1012] border-t border-[#202124] text-white">

            <div className="container mx-auto px-5 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">

                {/* Logo */}
                <div className="flex items-center gap-1.5">
                    <Image
                        src={logo}
                        alt="FITLOG"
                        className="w-[20px] h-[20px] object-contain"
                    />

                    <div className="text-[14px] font-black tracking-wider">
                        FITLOG
                    </div>
                </div>

                {/* Copyright */}
                <p className="text-[12px] text-[#9CA0A6] text-center sm:text-right">
                    © {new Date().getFullYear()} FitLog — Workout Library.
                    Train hard, log honest.
                </p>

            </div>

        </footer>
    );
};

export default Footer;