import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Image as ImageIcon, AlertCircle, CheckCircle2, Info, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { recognizeTrafficSign, RecognitionResult } from '@/src/services/gemini';

export default function TrafficSignRecognition() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<RecognitionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
      setResult(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const analyzeImage = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const mimeType = image.split(';')[0].split(':')[1];
      const res = await recognizeTrafficSign(image, mimeType);
      setResult(res);
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-8 py-12" id="demo">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* Main Content Area */}
        <div className="space-y-8">
          <Card className="bg-white border-border shadow-sm rounded-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Real-time Recognition</h2>
              <p className="text-muted-foreground">Upload an image of a traffic sign to verify with the ResNet-50 Classifier.</p>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className={`relative w-full max-w-lg mx-auto aspect-video rounded-md border-2 border-dashed transition-all flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden mb-8
                ${image ? 'border-primary bg-primary/5' : 'border-border bg-muted hover:border-primary hover:bg-primary/5'}`}
              onClick={() => !image && fileInputRef.current?.click()}
            >
              {image ? (
                <img src={image} alt="Uploaded sign" className="w-full h-full object-contain" />
              ) : (
                <>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground/50"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">Drag & drop image here</p>
                    <p className="text-xs text-muted-foreground">JPG, PNG or WEBP up to 10MB</p>
                  </div>
                </>
              )}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>

            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={reset} disabled={!image || isAnalyzing} className="rounded-sm px-6">
                Reset
              </Button>
              <Button onClick={analyzeImage} disabled={!image || isAnalyzing} className="rounded-sm px-8 font-bold min-w-[160px]">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Process Image'
                )}
              </Button>
            </div>

            {result && (
              <div className="mt-8 flex justify-center">
                <div className="inline-flex items-center gap-3 bg-[#ECFDF5] border border-[#D1FAE5] px-4 py-2 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm font-semibold text-[#065F46]">
                    Last Detection: {result.signName} ({Math.round(result.confidence * 100)}%)
                  </span>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-6 p-4 bg-destructive/5 border border-destructive/20 rounded-md text-destructive text-sm text-center">
                {error}
              </div>
            )}
          </Card>

          {/* Implementation Card */}
          <Card className="bg-white border-border shadow-sm rounded-lg p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 mb-4">Quick Implementation</h3>
            <div className="bg-[#1E293B] text-[#E2E8F0] p-4 rounded-md font-mono text-xs leading-relaxed overflow-x-auto">
              <span className="text-blue-400">import</span> signnet<br />
              model = signnet.load(<span className="text-green-400">'resnet50-v2'</span>)<br />
              result = model.predict(<span className="text-green-400">'image.jpg'</span>)<br />
              <span className="text-blue-400">print</span>(result.label, result.confidence)
            </div>
          </Card>
        </div>

        {/* Sidebar Area */}
        <aside className="space-y-6">
          <Card className="bg-white border-border shadow-sm rounded-lg p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 mb-4">Model Performance</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-muted p-3 rounded-md border border-border">
                <div className="text-xl font-bold text-primary">99.2%</div>
                <div className="text-[10px] uppercase font-bold text-muted-foreground">mAP Accuracy</div>
              </div>
              <div className="bg-muted p-3 rounded-md border border-border">
                <div className="text-xl font-bold text-primary">12ms</div>
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Inference</div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Trained on German Traffic Sign Recognition Benchmark (GTSRB) with over 50,000 images across 43 classes.
            </p>
          </Card>

          <Card className="bg-white border-border shadow-sm rounded-lg p-6 flex-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 mb-4">Documentation</h3>
            <div className="space-y-1">
              {['Getting Started Guide', 'Supported Sign Classes', 'Edge Deployment (TFLite)', 'Preprocessing Pipeline', 'Evaluation Metrics'].map((link) => (
                <a key={link} href="#" className="flex items-center gap-3 p-2 rounded-sm text-sm text-foreground hover:bg-muted border border-transparent hover:border-border transition-all">
                  <div className="w-4 h-4 bg-[#CBD5E1] rounded-sm shrink-0" />
                  {link}
                </a>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
