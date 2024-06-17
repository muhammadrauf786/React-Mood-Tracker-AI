"use client";
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import JournalInput from '@/components/JournalInput';
import MoodHeatmap, { MoodEntry } from '@/components/MoodHeatmap';
import AIReflection from '@/components/AIReflection';

export default function Home() {
    const [entries, setEntries] = useState<MoodEntry[]>([]);
    const [currentReflection, setCurrentReflection] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('moodEntries');
        if (saved) {
            try {
                setEntries(JSON.parse(saved));
            } catch(e) {}
        }
        setMounted(true);
    }, []);

    const handleAnalyze = async (text: string) => {
        setLoading(true);
        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            
            if (!data.error) {
                setCurrentReflection(data);
                
                const today = format(new Date(), 'yyyy-MM-dd');
                const newEntry = { date: today, score: data.score };
                
                // Update or append
                const updatedEntries = entries.filter(e => e.date !== today).concat(newEntry);
                setEntries(updatedEntries);
                localStorage.setItem('moodEntries', JSON.stringify(updatedEntries));
            } else {
                alert(data.error);
            }
        } catch (error) {
            console.error(error);
            alert("Error connecting to AI.");
        }
        setLoading(false);
    };

    if (!mounted) return null;

    return (
        <main className="min-h-screen bg-[#f8f9fa] py-12 px-4 md:px-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">
                
                <header className="text-center md:text-left">
                    <h1 className="text-4xl font-serif font-bold text-slate-900 mb-2 tracking-tight">Mindful AI</h1>
                    <p className="text-slate-500">Your private, AI-powered emotional journal.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="h-[400px]">
                        <JournalInput onAnalyze={handleAnalyze} isLoading={loading} />
                    </div>
                    <div className="h-[400px]">
                        <AIReflection data={currentReflection} />
                    </div>
                </div>

                <div className="pt-8">
                    <MoodHeatmap entries={entries} />
                </div>
            </div>
        </main>
    );
}
