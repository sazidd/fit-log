"use client";
import { WorkoutsContext } from '@/context/WorkoutsContext';
import { ILibrary } from '@/types/library.type';
import { Bookmark } from 'lucide-react';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';

const SaveButton = ({ library }: { library: ILibrary }) => {

    const { save, setSave } = useContext(WorkoutsContext);


    const handleSave = () => {
        setSave([...save, library])
        toast.success(`You have added today's plan"${library.name}"`);
    }

    return (
        <button className="flex items-center justify-center gap-2 border border-[#303136] hover:border-[#C4F82A] hover:text-[#C4F82A] text-white text-sm font-medium px-6 py-3.5 rounded-xl transition-colors duration-300 cursor-pointer" onClick={() => handleSave()}>

            <Bookmark size={18} />
            Save for later

        </button>
    );
};

export default SaveButton;