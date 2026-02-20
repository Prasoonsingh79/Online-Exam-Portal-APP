"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

// Button to print the current page result
export default function PrintButton() {
    return (
        <Button
            onClick={() => window.print()}
            className="gap-2 bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
        >
            <Printer className="w-4 h-4" />
            Print Result
        </Button>
    );
}
