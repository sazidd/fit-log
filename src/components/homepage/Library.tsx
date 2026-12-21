import { Clock, Flame, Star } from 'lucide-react';
import Image from 'next/image';
import LibraryCard from '../shared/LibraryCard';
import { ILibrary } from '@/types/library.type';

const getLibrary = async () => {
    try {
        const response = await fetch('https://api.abcz.workers.dev/api/fitlog');
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching library data:", error);
        return [];
    }
};

const Library = async () => {

    const libraryData = await getLibrary();
    console.log(libraryData);

    return (
        <div className="container mx-auto px-4 sm:px-5 lg:px-6 py-6 sm:py-8 lg:py-10">

            {/* Section Heading */}
            <div className="mb-5 sm:mb-7">
                <h2 className="text-white text-[24px] sm:text-[26px] lg:text-[28px] font-black uppercase tracking-tight">
                    The Library
                </h2>

                <p className="text-[#9CA0A6] text-[12px] sm:text-[13px] mt-1">
                    Twelve lifts covering every major muscle group.
                </p>
            </div>

            {/* Workout Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">

                {
                    libraryData.map((library: ILibrary, ind: number) => {
                        return <LibraryCard key={ind} library={library} />;
                    })
                }

            </div>

        </div>
    );
};

export default Library;