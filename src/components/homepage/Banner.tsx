import Image from 'next/image';
import bannerImg from '@/assets/banner.png';

const Banner = () => {
    return (
        <div className="w-full bg-[#0F1012] px-4 md:px-6 py-6">

    <div className="container mx-auto bg-[#17181C] border border-[#26272B] rounded-2xl min-h-[380px] flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 lg:px-12 py-10 gap-8 overflow-hidden">

        {/* Banner Content */}
        <div className="w-full md:w-[60%]">

            <div className="text-[#C4F82A] text-[11px] font-semibold tracking-widest uppercase mb-5">
                Workout Library
            </div>

            <div className="text-white text-[36px] sm:text-[44px] lg:text-[54px] font-black uppercase leading-[0.98] tracking-tight">
                Train with intent. Log
                <br className="hidden lg:block" />
                {" "}every set.
            </div>

            <div className="text-[#9CA0A6] text-[14px] sm:text-[15px] leading-relaxed max-w-[440px] mt-5">
                FitLog is a dark, no-nonsense gym companion: pick a lift,
                lock it into today&apos;s plan, and watch the week&apos;s work add up.
            </div>

            <button className="mt-6 bg-[#C4F82A] hover:bg-[#B4E820] text-[#0F1012] px-6 py-3 rounded-md text-[11px] font-bold uppercase transition-colors cursor-pointer">
                Browse Workouts
            </button>

        </div>

        {/* Banner Image */}
        <div className="w-full md:w-[40%] flex items-center justify-center">

            <div className="relative w-[220px] h-[250px] sm:w-[260px] sm:h-[280px] lg:w-[300px] lg:h-[300px]">

                <Image
                    src={bannerImg}
                    alt="Workout illustration"
                    fill
                    sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 300px"
                    className="object-contain"
                />

            </div>

        </div>

    </div>

</div>
    );
};

export default Banner;