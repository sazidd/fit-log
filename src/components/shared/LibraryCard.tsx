import { ILibrary } from '@/types/library.type';
import { Clock, Flame, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ILibraryCardProps {
    library: ILibrary
}

const LibraryCard = ({ library }: ILibraryCardProps) => {
    return (
        <Link href={`/workouts/${library.id}`}>


            <div
                className="min-w-0 h-full flex flex-col bg-[#17181C] border border-[#26272B] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer hover:border-[#C4F82A]/40 transition-colors duration-300"
            >

                {/* Workout Image */}
                {/* Workout Image */}
                <div className="relative w-full h-[220px] sm:h-[240px] lg:h-[260px] bg-[#17181C] overflow-hidden">
                    <Image
                        src={library.image}
                        alt={library.name}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover"
                    />
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col flex-1">

                    {/* Muscle Groups */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3">
                        {
                            library.muscleGroups.map((muscle, ind) => {
                                return (
                                    <span
                                        key={ind}
                                        className="bg-[#C4F82A] text-black text-[10px] sm:text-[11px] font-bold uppercase px-2.5 sm:px-3 py-0.5 rounded-full"
                                    >
                                        {muscle}
                                    </span>
                                );
                            })
                        }
                    </div>

                    {/* Workout Name */}
                    <h3 className="text-white text-[16px] sm:text-[17px] lg:text-[19px] font-black uppercase tracking-wide break-words">
                        {library.name}
                    </h3>

                    {/* Equipment */}
                    <p className="text-[#9CA0A6] text-[12px] sm:text-[13px] mt-1 mb-4">
                        {library.equipment}
                    </p>

                    {/* Workout Information */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:gap-x-4 border-t border-[#292A2E] mt-auto pt-3 text-[#9CA0A6] text-[11px] sm:text-[12px]">

                        {/* Duration */}
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                            <Clock size={14} className="shrink-0" />
                            <span>{library.duration} min</span>
                        </div>

                        {/* Calories Burned */}
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                            <Flame size={14} className="shrink-0" />
                            <span>{library.caloriesBurned} kcal</span>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                            <Star size={14} className="shrink-0" />
                            <span>{library.rating}</span>
                        </div>

                    </div>

                </div>

            </div>

        </Link>

    );
};

export default LibraryCard;