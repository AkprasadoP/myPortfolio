import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Toaster } from "@/components/ui/toaster";
import { SuitUp } from "@/components/ui/SuitUp";
import { KonamiWatcher } from "@/components/ui/KonamiWatcher";
import { CommandPalette } from "@/components/CommandPalette";

function App() {
  // Suit-up intro is an easter egg now — only the Konami code plays it.
  const [suitSeq, setSuitSeq] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      {suitSeq > 0 && <SuitUp key={`suit-${suitSeq}`} />}
      <KonamiWatcher onMatch={() => setSuitSeq((s) => s + 1)} />
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <CommandPalette />
    </MotionConfig>
  );
}

export default App;
