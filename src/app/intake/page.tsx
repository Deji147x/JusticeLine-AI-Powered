import VoiceInterface from "@/components/intake/VoiceInterface";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function IntakePage() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <header className="p-4 border-b border-border/40">
                <div className="container mx-auto flex items-center">
                    <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
                        <ChevronLeft className="h-5 w-5 mr-1" />
                        Back to Home
                    </Link>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-lg mb-8 text-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Intake & Analysis</h1>
                    <p className="text-muted-foreground">Our AI engine is ready. You can speak in any language.</p>
                </div>

                <VoiceInterface />

                <div className="mt-12 p-4 max-w-md text-center text-xs text-muted-foreground border border-border/40 rounded-lg bg-muted/20">
                    <p><strong>Privacy Note:</strong> Your voice data is encrypted. We do not share your identity with your employer.</p>
                </div>
            </main>
        </div>
    );
}
