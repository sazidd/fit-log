import { ILibrary } from '@/types/library.type';
import { Check, Clock, Star, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface IMyPlanCardProps {

    library: ILibrary;
    isCompleted: boolean;
    onMarkAsDone: (id: number) => void;
    onRemove: (id: number) => void;
}

const MyPlanCard = ({ library, isCompleted, onMarkAsDone, onRemove }: IMyPlanCardProps) => {



    return (
        <div
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 rounded-2xl border border-[#25272B] bg-[#15181C] p-4"
        >

            {/* Left Side */}
            <div className="flex items-center gap-4">

                {/* Exercise Image */}
                <div className="relative w-[110px] sm:w-[150px] h-[85px] shrink-0 overflow-hidden rounded-xl">

                    <Image
                        src={library.image}
                        alt={library.name}
                        fill
                        sizes="(max-width: 640px) 110px, 150px"
                        className="object-cover"
                    />

                </div>

                {/* Exercise Information */}
                <div className="flex flex-col gap-1.5">

                    <h2 className="text-sm sm:text-base font-black uppercase tracking-wide text-white">
                        {library.name}
                    </h2>

                    <p className="text-xs text-[#9CA0A6]">
                        {library.equipment}
                    </p>

                    {/* Statistics */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#D1D1D1]">

                        <div className="flex items-center gap-1">
                            <Clock
                                size={14}
                                className="text-[#C4F82A]"
                            />
                            <span>{library.duration} min</span>
                        </div>

                        <div className="flex items-center gap-1">
                            <Star
                                size={14}
                                className="text-[#C4F82A]"
                            />
                            <span>{library.rating}</span>
                        </div>

                    </div>

                </div>

            </div>

            {/* Right Side - Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">

                {/* View Details */}
                <Link
                    href={`/workouts/${library.id}`}
                    className="flex items-center justify-center rounded-full border border-[#35383D] px-5 py-2.5 text-xs font-medium text-[#D1D1D1] hover:border-[#C4F82A] hover:text-[#C4F82A] transition-colors duration-300"
                >
                    View Details
                </Link>

                {/* Mark as Done */}
                <button
                    type="button"
                    onClick={() => onMarkAsDone(library.id)}
                    disabled={isCompleted}
                    className={`flex items-center justify-center gap-2
        rounded-full px-5 py-2.5 text-xs font-semibold
        transition-colors duration-300
        ${isCompleted
                            ? "bg-green-900/30 text-green-400 cursor-default"
                            : "bg-[#C4F82A] text-black hover:bg-[#B4E622] cursor-pointer"
                        }`}
                >
                    <Check size={15} />
                    {isCompleted ? "Completed" : "Mark as Done"}
                </button>

                {/* Remove Button */}
                {/* Remove Button */}
                <button
                    type="button"
                    onClick={() => onRemove(library.id)}
                    aria-label="Remove exercise"
                    className="flex items-center justify-center p-2 text-[#9CA0A6] hover:text-red-500 transition-colors duration-300 cursor-pointer"
                >
                    <X size={17} />
                </button>

            </div>

        </div>
    );
};

export default MyPlanCard;