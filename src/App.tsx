/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header, Hero } from './components/Hero';
import TrafficSignRecognition from './components/TrafficSignRecognition';
import Documentation from './components/Documentation';
import { Separator } from '@/components/ui/separator';
import { Shield, Github, Twitter, Linkedin } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Header />
      
      <main>
        <Hero />
        
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Separator className="opacity-50" />
        </div>

        <TrafficSignRecognition />

        <div className="max-w-7xl mx-auto px-4 py-12">
          <Separator className="opacity-50" />
        </div>

        <Documentation />
      </main>

      <footer className="h-12 bg-white border-t border-border flex items-center justify-between px-8 text-xs text-muted-foreground">
        <div>&copy; 2024 SignSense AI. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <span>Model: v2.4.1-stable</span>
          <span className="text-accent font-bold flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-accent" />
            System Online
          </span>
        </div>
      </footer>
    </div>
  );
}

