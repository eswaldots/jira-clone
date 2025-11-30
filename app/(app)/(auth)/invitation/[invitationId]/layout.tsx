import { Card } from "@/components/ui/card";
import { AnimatePresence } from "motion/react";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode}) {
    return (
        <Card className="w-sm">
            <AnimatePresence>
            {children}
            </AnimatePresence>
        </Card>
    )
}
