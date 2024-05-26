"use client";
import React, { useState } from 'react';
import Flashcard, { CardProps } from './Flashcard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DeckManagerProps {
    cards: CardProps[];
    onReset: () => void;
}

export default function DeckManager({ cards, onReset }: DeckManagerProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextCard = () => {
        if (currentIndex < cards.length - 1) setCurrentIndex(c => c + 1);
    };

    const prevCard = () => {
        if (currentIndex > 0) setCurrentIndex(c => c - 1);
    };

    if (!cards || cards.length === 0) return null;

    return (
        <div className="w-full max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            <div className="flex justify-between items-center mb-6 text-slate-500 font-medium">
                <span>Card {currentIndex + 1} of {cards.length}</span>
                <button onClick={onReset} className="text-sm hover:text-indigo-600 transition-colors">Start Over</button>
            </div>
            
            <Flashcard 
                // Using key to force re-render/reset flip state when moving to next card
                key={currentIndex} 
                question={cards[currentIndex].question} 
                answer={cards[currentIndex].answer} 
            />
            
            <div className="flex justify-between items-center mt-8">
                <button 
                    onClick={prevCard} 
                    disabled={currentIndex === 0}
                    className="flex items-center gap-2 px-6 py-3 bg-white rounded-lg shadow-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    <ChevronLeft className="w-5 h-5" /> Previous
                </button>
                <button 
                    onClick={nextCard} 
                    disabled={currentIndex === cards.length - 1}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 rounded-lg shadow-md font-medium text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    Next <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
