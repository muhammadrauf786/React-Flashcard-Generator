"use client";
import { useState } from 'react';
import DeckManager from '@/components/DeckManager';
import { Sparkles, Loader2, BookOpen } from 'lucide-react';

export default function Home() {
    const [text, setText] = useState("");
    const [cards, setCards] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!text.trim()) return;
        setLoading(true);
        setCards([]);
        
        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            
            if (data.cards) {
                setCards(data.cards);
            } else {
                alert(data.error || "Failed to generate flashcards.");
            }
        } catch (error) {
            console.error(error);
            alert("Error generating flashcards.");
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-[#f8fafc] py-16 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-6 shadow-sm">
                        <BookOpen className="w-8 h-8" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                        Instant Flashcards
                    </h1>
                    <p className="text-lg text-slate-500 max-w-xl mx-auto">
                        Paste your study material, notes, or articles below. Our AI will automatically extract the key concepts into an interactive 3D study deck.
                    </p>
                </header>

                {cards.length === 0 ? (
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Study Material <span className="text-slate-400 font-normal">(Max 5000 chars)</span>
                        </label>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            maxLength={5000}
                            placeholder="Paste your Wikipedia article, lecture notes, or PDF text dump here..."
                            className="w-full h-64 p-4 bg-slate-50 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-700 leading-relaxed mb-6"
                        />
                        <div className="flex justify-between items-center">
                            <span className={\`text-xs font-mono \${text.length >= 5000 ? 'text-red-500' : 'text-slate-400'}\`}>
                                {text.length} / 5000
                            </span>
                            <button
                                onClick={handleGenerate}
                                disabled={loading || !text.trim()}
                                className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-xl shadow-md flex items-center gap-2 hover:bg-indigo-700 transition-all disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                                {loading ? "Extracting Concepts..." : "Generate Deck"}
                            </button>
                        </div>
                    </div>
                ) : (
                    <DeckManager cards={cards} onReset={() => setCards([])} />
                )}
            </div>
        </main>
    );
}
