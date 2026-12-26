"use client";
import { WorkoutsContext } from '@/context/WorkoutsContext';
import { ILibrary } from '@/types/library.type';
import { CalendarPlus } from 'lucide-react';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';


const TodaysPlanButton = ({ library }: { library: ILibrary }) => {


    const { todaysPlan, setTodaysPlan } = useContext(WorkoutsContext);


    const handleTodaysPlan = () => {
        console.log("Button clicked");
        console.log("Library:", library);
        console.log("Today's Plan:", todaysPlan);
        setTodaysPlan([...todaysPlan, library])
        toast.success(`You have added today's plan"${library.name}"`);
    }

    return (
        <button className="flex items-center justify-center gap-2 bg-[#C4F82A] hover:bg-[#B4E622] text-black font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors duration-300 cursor-pointer" onClick={() => handleTodaysPlan()}>

            <CalendarPlus size={18} />
            Add to today&apos;s plan

        </button>
    );
};

export default TodaysPlanButton;