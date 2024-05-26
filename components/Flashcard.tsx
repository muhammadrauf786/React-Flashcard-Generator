"use client";
import React, { useState } from 'react';

export interface CardProps {
    question: string;
    answer: string;
}

export default function Flashcard({ question, answer }: CardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div 
            className="w-full h-80 perspective-1000 cursor-pointer group"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div 
                className={\`relative w-full h-full duration-500 preserve-3d \${isFlipped ? 'rotate-y-180' : ''}\`}
            >
                {/* Front (Question) */}
                <div className="absolute w-full h-full backface-hidden flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl p-8 border-t-8 border-indigo-500">
                    <span className="absolute top-4 left-4 text-xs font-bold text-indigo-400 uppercase tracking-widest">Question</span>
                    <h3 className="text-2xl text-center text-slate-800 font-medium">{question}</h3>
                    <p className="absolute bottom-4 text-sm text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">Click to reveal</p>
                </div>

                {/* Back (Answer) */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 flex flex-col items-center justify-center bg-indigo-50 rounded-2xl shadow-xl p-8 border-t-8 border-emerald-400">
                    <span className="absolute top-4 left-4 text-xs font-bold text-emerald-500 uppercase tracking-widest">Answer</span>
                    <h3 className="text-xl text-center text-slate-800 leading-relaxed">{answer}</h3>
                </div>
            </div>
            
            <style jsx>{\`
                .perspective-1000 {
                    perspective: 1000px;
                }
                .preserve-3d {
                    transform-style: preserve-3d;
                }
                .backface-hidden {
                    backface-visibility: hidden;
                    -webkit-backface-visibility: hidden;
                }
                .rotate-y-180 {
                    transform: rotateY(180deg);
                }
            \`}</style>
        </div>
    );
}
