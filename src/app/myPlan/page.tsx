"use client";

import { WorkoutsContext } from '@/context/WorkoutsContext';
import { ILibrary } from '@/types/library.type';
import Link from 'next/link';
import React, { useContext, useState } from 'react';
import MyPlanCard from '@/components/shared/MyPlanCard';


const MyPlanPage = () => {

    const {
        todaysPlan,
        setTodaysPlan,
        save,
        setSave
    } = useContext(WorkoutsContext);

    const [sortBy, setSortBy] = useState<"duration" | "name" | "difficulty">("duration");

    const [activeTab, setActiveTab] = useState("saved");


    const [completedIds, setCompletedIds] = useState<number[]>([]);

    const handleMarkAsDone = (id: number) => {
        setCompletedIds((prev) => {
            if (prev.includes(id)) {
                return prev;
            }

            return [...prev, id];
        });
    };


    const handleRemove = (id: number) => {
        if (activeTab === "today") {
            setTodaysPlan((prev) =>
                prev.filter((library) => library.id !== id)
            );
        } else {
            setSave((prev) =>
                prev.filter((library) => library.id !== id)
            );
        }
    };


    const sortWorkouts = (libraries: ILibrary[]) => {
        const sortedWorkOuts = [...libraries];

        if (sortBy === "duration") {
            sortedWorkOuts.sort((a, b) => b.duration - a.duration);
        } else if (sortBy === "name") {
            sortedWorkOuts.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === "difficulty") {
            sortedWorkOuts.sort((a, b) => a.difficulty.localeCompare(b.difficulty));
        }

        return sortedWorkOuts;

    }

    const activeData = sortWorkouts(
        activeTab === "today" ? todaysPlan : save
    ).filter((library, index, array) =>
        index === array.findIndex((item) => item.id === library.id)
    );

    console.log(activeData.map((library) => library.id));

    return (
        <section className="min-h-screen bg-[#0F1012] text-white">

            <div className="container mx-auto px-5 py-10">

                {/* Page Heading */}
                <div className="mb-6">
                    <h1 className="text-3xl font-black uppercase tracking-tight">
                        My Plan
                    </h1>

                    <p className="mt-2 text-sm text-[#9CA0A6]">
                        Organize your workouts and saved exercises.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-4 rounded-2xl border border-[#25272B] bg-[#15181C] p-5 sm:p-8">

                    <div>
                        <p className="text-xs sm:text-sm text-[#9CA0A6]">
                            Exercises
                        </p>

                        <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#C4F82A]">
                            {activeData.length}
                        </h2>
                    </div>

                    <div>
                        <p className="text-xs sm:text-sm text-[#9CA0A6]">
                            Minutes
                        </p>

                        <h2 className="mt-2 text-3xl sm:text-4xl font-black">
                            {activeData.reduce((acc, currentItem) => {
                                const totalMinutes = currentItem.duration + acc;
                                return totalMinutes;
                            }, 0)}
                        </h2>
                    </div>

                    <div>
                        <p className="text-xs sm:text-sm text-[#9CA0A6]">
                            Calories
                        </p>

                        <h2 className="mt-2 text-3xl sm:text-4xl font-black">
                            {activeData.reduce((acc, currItem) => {
                                const totalCalories = currItem.caloriesBurned + acc;
                                return totalCalories;
                            }, 0)}
                        </h2>
                    </div>

                </div>

                {/* Tabs and Sorting */}
                <div className="my-7 flex flex-wrap items-center justify-between gap-4">

                    {/* Tabs */}
                    <div className="flex items-center gap-1 rounded-xl border border-[#25272B] bg-[#15181C] p-1">

                        <button
                            onClick={() => setActiveTab("today")}
                            className={`px-5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all
                                ${activeTab === "today"
                                    ? "bg-[#252B33] text-white"
                                    : "text-[#9CA0A6] hover:text-white"
                                }`}
                        >
                            Today&apos;s Plan
                        </button>

                        <button
                            onClick={() => setActiveTab("saved")}
                            className={`px-5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all
                                ${activeTab === "saved"
                                    ? "bg-[#252B33] text-white"
                                    : "text-[#9CA0A6] hover:text-white"
                                }`}
                        >
                            Saved
                        </button>

                    </div>

                    {/* Sort By */}
                    <div className="flex items-center gap-3">

                        <span className="text-xs text-[#9CA0A6]">
                            Sort By
                        </span>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as "duration" | "name" | "difficulty")}
                            className="rounded-lg border border-[#25272B] bg-[#15181C] px-3 py-2 text-xs text-[#D1D1D1] outline-none cursor-pointer focus:border-[#C4F82A]"
                        >
                            <option value="duration">Duration</option>
                            <option value="name">Name</option>
                            <option value="difficulty">Difficulty</option>
                        </select>

                    </div>

                </div>

                {/* Conditional Content */}
                {
                    activeData?.length > 0 ? (

                        /* Data Available */
                        <div className="flex flex-col gap-4">

                            {activeData.map((library: ILibrary) => {
                                return (
                                    <MyPlanCard
                                        key={library.id}
                                        library={library}
                                        isCompleted={completedIds.includes(library.id)}
                                        onMarkAsDone={handleMarkAsDone}
                                        onRemove={handleRemove} />
                                );
                            })}

                        </div>

                    ) : (

                        /* Empty State */
                        <div className="min-h-[320px] flex flex-col items-center justify-center rounded-xl border border-dashed border-[#25272B] bg-[#111316] px-5 py-12 text-center">

                            <h2 className="text-xl font-black uppercase tracking-wide">
                                Nothing Here Yet
                            </h2>

                            <p className="mt-2 text-sm text-[#9CA0A6]">
                                Browse the library and find exercises for your plan.
                            </p>

                            <Link
                                href="/workouts"
                                className="mt-6 rounded-full bg-[#C4F82A] px-6 py-3 text-xs font-bold text-black transition-all hover:bg-[#D4FF50]"
                            >
                                Go to workouts
                            </Link>

                        </div>

                    )
                }

            </div>

        </section>
    );
};

export default MyPlanPage;