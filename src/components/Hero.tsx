import { motion } from 'motion/react';
import { Shield, ArrowRight, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-border flex items-center justify-between px-8">
      <div className="flex items-center gap-2 font-extrabold text-xl text-primary tracking-tight">
        <div className="w-6 h-6 bg-primary rounded-sm shadow-sm" />
        SignSense AI
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a href="#" className="text-sm font-medium text-primary">Demo</a>
        <a href="#docs" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Documentation</a>
        <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">API Reference</a>
        <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Model Zoo</a>
      </nav>
      <Button size="sm" className="bg-foreground text-white hover:bg-foreground/90 rounded-sm px-6">
        GitHub
      </Button>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative pt-32 pb-16 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col items-center text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider"
          >
            <Zap className="w-3 h-3" />
            Model v2.4.1-stable
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight"
          >
            Real-time Traffic Sign <br />
            <span className="text-primary">Recognition Intelligence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl text-lg text-muted-foreground leading-relaxed"
          >
            Upload an image of a traffic sign to verify with our state-of-the-art 
            ResNet-50 Classifier. Trained on over 50,000 global samples.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 pt-4"
          >
            <Button size="lg" className="rounded-sm px-8 font-bold" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
              Launch Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-sm px-8 font-bold bg-white" onClick={() => document.getElementById('docs')?.scrollIntoView({ behavior: 'smooth' })}>
              View Docs
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
