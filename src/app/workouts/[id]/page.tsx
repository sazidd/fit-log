import { ILibrary } from '@/types/library.type';
import { Bookmark, CalendarPlus } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

interface IWorkoutDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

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


const WorkoutDetailsPage = async ({ params }: IWorkoutDetailsPageProps) => {

    const { id } = await params;
    const workOutData = await getLibrary();
    const library = workOutData.find((library: ILibrary)=> String(library.id) == id) as ILibrary;

    return (
        <div className="container mx-auto px-4 sm:px-6 py-8 lg:py-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
    
            {/* Left Side - Workout Image */}
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#17181C]">
    
                <Image
                    src={library.image}
                    alt={library.name}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-contain"
                />
    
            </div>
    
            {/* Right Side - Workout Details */}
            <div className="flex flex-col gap-5">
    
                {/* Title and Description */}
                <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white">
                        {library.name}
                    </h1>
    
                    <p className="text-[#9CA0A6] text-sm sm:text-base leading-relaxed mt-3">
                        {library.description}
                    </p>
                </div>
    
                {/* Muscle Groups */}
                <div className="flex flex-wrap gap-2">
                    {
                        library.muscleGroups.map((muscle, index) => (
                            <span
                                key={index}
                                className="bg-[#C4F82A] text-black text-xs font-semibold px-4 py-1.5 rounded-full"
                            >
                                {muscle}
                            </span>
                        ))
                    }
                </div>
    
                {/* Workout Information */}
                <div className="bg-[#17181C] border border-[#26272B] rounded-2xl overflow-hidden divide-y divide-[#26272B]">
    
                    {
                        [
                            { label: "Equipment", value: library.equipment },
                            { label: "Difficulty", value: library.difficulty },
                            { label: "Sets", value: library.sets },
                            { label: "Reps", value: library.reps },
                            { label: "Duration", value: `${library.duration} min` },
                            { label: "Calories", value: `${library.caloriesBurned} kcal` },
                            { label: "Rating", value: library.rating }
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center justify-between gap-4 px-5 py-4"
                            >
                                <span className="text-[#9CA0A6] text-xs font-medium uppercase tracking-wider">
                                    {item.label}
                                </span>
    
                                <span className="text-white text-sm text-right">
                                    {item.value}
                                </span>
                            </div>
                        ))
                    }
    
                </div>
    
                {/* Instructions */}
                <div className="mt-2">
    
                    <h2 className="text-lg font-bold text-white uppercase tracking-wide mb-4">
                        Instructions
                    </h2>
    
                    <ol className="list-decimal list-outside pl-5 space-y-3 text-[#9CA0A6] text-sm leading-relaxed">
                        {
                            library.instructions.map((instruction, index) => (
                                <li key={index} className="pl-1">
                                    {instruction}
                                </li>
                            ))
                        }
                    </ol>
    
                </div>
    
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-4">
    
                    <button className="flex items-center justify-center gap-2 bg-[#C4F82A] hover:bg-[#B4E622] text-black font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors duration-300 cursor-pointer">
    
                        <CalendarPlus size={18} />
                        Add to today&apos;s plan
    
                    </button>
    
                    <button className="flex items-center justify-center gap-2 border border-[#303136] hover:border-[#C4F82A] hover:text-[#C4F82A] text-white text-sm font-medium px-6 py-3.5 rounded-xl transition-colors duration-300 cursor-pointer">
    
                        <Bookmark size={18} />
                        Save for later
    
                    </button>
    
                </div>
    
            </div>
    
        </div>
    
    </div>
    );
};

export default WorkoutDetailsPage;