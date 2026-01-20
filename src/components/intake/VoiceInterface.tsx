"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Square, ArrowRight, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VoiceInterface() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState<"idle" | "listening" | "processing" | "result">("idle");
    const [translation, setTranslation] = useState<any>(null);

    const processAudio = async (recordedText: string) => {
        setIsListening(false);
        setStep("processing");
        setIsProcessing(true);
        setTranscript(recordedText);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: recordedText }),
            });

            if (!response.ok) throw new Error("Analysis failed");

            const data = await response.json();
            setTranslation(data);
            setStep("result");
        } catch (error) {
            console.error(error);
            setStep("idle");
            alert("Something went wrong with the analysis. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const simulateProcessing = () => {
        // For demo: Use a hardcoded text if no real speech API is connected yet.
        // In full prod, this string comes from the STT engine.
        const demoText = "I was working at the construction site on 5th Avenue. My boss told me to work overtime last Saturday, 10 hours. But when I got my paycheck today, he only paid me for the regular 40 hours. He said overtime isn't real.";
        processAudio(demoText);
    };

    const startListening = () => {
        setStep("listening");
        setIsListening(true);
        // In a real app, we'd hook up MediaRecorder or Web Speech API here.
        // For this robust demo, we just simulate the user speaking for 3 seconds then auto-stop or let them stop.
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4 space-y-6">
            {/* Status Area */}
            <div className="min-h-[200px] flex flex-col items-center justify-center p-8 rounded-2xl border border-border/50 bg-card shadow-lg relative overflow-hidden">

                {step === "idle" && (
                    <div className="text-center space-y-4">
                        <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto">
                            <Mic className="w-8 h-8 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold">Tell Us Your Story</h2>
                        <p className="text-muted-foreground">Tap the microphone and speak freely.<br />We'll handle the legal stuff.</p>
                    </div>
                )}

                {step === "listening" && (
                    <div className="text-center space-y-8 animate-in fade-in zoom-in duration-300">
                        <div className="relative">
                            <span className="absolute inset-0 rounded-full bg-red-500/20 animate-ping"></span>
                            <div className="bg-red-500/10 p-6 rounded-full relative">
                                <Mic className="w-12 h-12 text-red-500 animate-pulse" />
                            </div>
                        </div>
                        <p className="text-lg font-medium text-red-400">Listening...</p>
                    </div>
                )}

                {step === "processing" && (
                    <div className="text-center space-y-4 animate-in fade-in duration-500">
                        <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto" />
                        <div className="space-y-1">
                            <h3 className="text-lg font-semibold">Analyzing Narrative...</h3>
                            <p className="text-sm text-muted-foreground">Translating to legal terminology</p>
                        </div>
                    </div>
                )}

                {step === "result" && (
                    <div className="w-full space-y-6 text-left animate-in slide-in-from-bottom-4 duration-500">
                        <div className="space-y-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your Story (Transcribed)</span>
                            <p className="p-4 bg-muted/30 rounded-lg italic text-muted-foreground">"{transcript}"</p>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-primary" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">JusticeLine Legal Translation</span>
                            </div>
                            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-3">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-lg text-primary">{translation.issue}</h4>
                                        <div className="flex gap-2 mt-1">
                                            {translation.statutes.map((s: string) => (
                                                <span key={s} className="px-2 py-0.5 bg-background/50 rounded text-xs border border-primary/20">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <span className="px-2 py-1 bg-red-500/10 text-red-500 text-xs font-bold rounded uppercase">{translation.severity} Severity</span>
                                </div>
                                <p className="text-sm">{translation.summary}</p>
                            </div>
                        </div>

                        <button className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                            Proceed to File Complaint <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4">
                {step === "idle" && (
                    <button
                        onClick={startListening}
                        className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-all active:scale-95"
                    >
                        <Mic className="w-5 h-5" /> Tap to Speak
                    </button>
                )}

                {step === "listening" && (
                    <button
                        onClick={simulateProcessing}
                        className="flex items-center gap-2 px-8 py-4 bg-destructive text-destructive-foreground rounded-full font-bold text-lg shadow-lg hover:bg-destructive/90 transition-all active:scale-95"
                    >
                        <Square className="w-5 h-5 fill-current" /> Stop & Analyze
                    </button>
                )}

                {step === "result" && (
                    <button
                        onClick={() => { setStep("idle"); setTranscript(""); setTranslation(null); }}
                        className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
                    >
                        Start New Report
                    </button>
                )}
            </div>
        </div>
    );
}
