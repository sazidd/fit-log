"use client";

import { ILibrary } from '@/types/library.type';
import React, { createContext, ReactNode, useState } from 'react';

interface IWorkoutsContext {
    todaysPlan: ILibrary[];
    setTodaysPlan: React.Dispatch<React.SetStateAction<ILibrary[]>>;
    save: ILibrary[];
    setSave: React.Dispatch<React.SetStateAction<ILibrary[]>>;
}

export const WorkoutsContext = createContext<IWorkoutsContext>({
    todaysPlan: [],
    setTodaysPlan: () => { },
    save: [],
    setSave: () => { }
});

const WorkoutsProvider = ({ children }: { children: ReactNode }) => {

    const [todaysPlan, setTodaysPlan] = useState<ILibrary[]>([]);
    const [save, setSave] = useState<ILibrary[]>([]);

    const sharedData = {
        todaysPlan,
        setTodaysPlan,
        save,
        setSave
    };

    return (
        <WorkoutsContext.Provider value={sharedData}>
            {children}
        </WorkoutsContext.Provider>
    );
};

export default WorkoutsProvider;