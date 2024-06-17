"use client";
import React, { useState } from 'react';
import { PenTool, Loader2 } from 'lucide-react';

interface JournalInputProps {
    onAnalyze: (text: string) => void;
    isLoading: boolean;
}

export default function JournalInput({ onAnalyze, isLoading }: JournalInputProps) {
    const [text, setText] = useState("");

    const handleSubmit = () => {
        if (text.trim().length > 10) {
            onAnalyze(text);
            setText("");
        }
    };

    return (
        <div className="w-full bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full">
            <h2 className="text-xl font-serif text-slate-800 mb-4 flex items-center gap-2">
                <PenTool className="w-5 h-5 text-indigo-500" />
                How are you feeling today?
            </h2>
            
            <textarea 
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Write your thoughts here. Be honest. The AI will analyze the tone of your text to determine your mood score..."
                className="w-full flex-1 min-h-[200px] p-4 bg-slate-50 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white text-slate-700 leading-relaxed mb-4 transition-all"
            />
            
            <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">
                    {text.length < 10 && text.length > 0 ? "Keep writing..." : "Your data is saved locally."}
                </span>
                <button 
                    onClick={handleSubmit}
                    disabled={isLoading || text.length <= 10}
                    className="px-6 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-indigo-600 transition-colors disabled:opacity-50 flex items-center gap-2 shadow-md"
                >
                    {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    {isLoading ? "Analyzing..." : "Save & Analyze"}
                </button>
            </div>
        </div>
    );
}
