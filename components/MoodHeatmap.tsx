"use client";
import React from 'react';
import ActivityCalendar from 'react-activity-calendar';
import { format, subDays } from 'date-fns';

export interface MoodEntry {
    date: string; // YYYY-MM-DD
    score: number; // 0-4
}

interface MoodHeatmapProps {
    entries: MoodEntry[];
}

export default function MoodHeatmap({ entries }: MoodHeatmapProps) {
    // Fill in a year of empty data, then overwrite with actual entries
    const today = new Date();
    const mapData = Array.from({ length: 365 }).map((_, i) => {
        const d = subDays(today, 364 - i);
        const dateStr = format(d, 'yyyy-MM-dd');
        const found = entries.find(e => e.date === dateStr);
        return {
            date: dateStr,
            count: found ? found.score : 0,
            level: found ? (found.score as 0|1|2|3|4) : 0
        };
    });

    const explicitTheme = {
        light: ['#f1f5f9', '#c7d2fe', '#818cf8', '#4f46e5', '#312e81'],
        dark: ['#1e293b', '#3730a3', '#4f46e5', '#6366f1', '#818cf8'],
    };

    return (
        <div className="w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Mood Heatmap</h3>
            <ActivityCalendar 
                data={mapData}
                theme={explicitTheme}
                labels={{
                    legend: {
                        less: "Negative",
                        more: "Positive"
                    }
                }}
                colorScheme="light"
                showWeekdayLabels
            />
        </div>
    );
}
