"use client";
import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface AIReflectionProps {
    data: {
        emotion_tag: string;
        ai_reply: string;
        score: number;
    } | null;
}

export default function AIReflection({ data }: AIReflectionProps) {
    if (!data) {
        return (
            <div className="w-full h-full min-h-[250px] bg-slate-50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                <Heart className="w-8 h-8 mb-4 opacity-20" />
                <p>Submit a journal entry to receive your emotional analysis and an AI reflection.</p>
            </div>
        );
    }

    const isPositive = data.score >= 3;
    const isNeutral = data.score === 2;
    
    return (
        <div className="w-full h-full min-h-[250px] bg-indigo-900 rounded-2xl shadow-lg p-8 text-white relative overflow-hidden animate-in fade-in zoom-in-95">
            <div className="absolute -top-10 -right-10 opacity-10">
                <Heart className="w-48 h-48" />
            </div>
            
            <div className="relative z-10 flex flex-col h-full justify-center">
                <div className="flex items-center gap-2 mb-6 text-indigo-200 text-sm font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    AI Reflection
                </div>
                
                <p className="text-xl leading-relaxed italic text-indigo-50 mb-8">
                    "{data.ai_reply}"
                </p>
                
                <div className="mt-auto flex items-center justify-between border-t border-indigo-800 pt-4">
                    <span className="text-indigo-300 text-sm">Detected Emotion:</span>
                    <span className={\`px-3 py-1 rounded-full text-xs font-bold \${
                        isPositive ? 'bg-emerald-500/20 text-emerald-300' :
                        isNeutral ? 'bg-amber-500/20 text-amber-300' :
                        'bg-rose-500/20 text-rose-300'
                    }\`}>
                        {data.emotion_tag}
                    </span>
                </div>
            </div>
        </div>
    );
}
