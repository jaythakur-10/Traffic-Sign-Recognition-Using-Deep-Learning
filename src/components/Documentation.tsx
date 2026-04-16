import ReactMarkdown from 'react-markdown';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookOpen, Shield, Zap, Cpu } from 'lucide-react';

const docsContent = `
# Traffic Sign Recognition System

Our system utilizes state-of-the-art Deep Learning architectures to provide real-time identification and classification of traffic signs.

## How it Works

1. **Image Pre-processing**: Input images are normalized and resized to ensure optimal feature extraction.
2. **Feature Extraction**: A Convolutional Neural Network (CNN) backbone extracts multi-scale visual features.
3. **Classification**: The extracted features are passed through a series of dense layers to determine the sign's identity and category.
4. **Contextual Analysis**: Our AI (Gemini 1.5 Flash) provides additional context, including safety recommendations and detailed descriptions.

## Supported Categories

- **Regulatory Signs**: Stop, Yield, Speed Limit, One Way.
- **Warning Signs**: Pedestrian Crossing, Slippery Road, Construction.
- **Information Signs**: Parking, Hospital, Telephone.
- **Guide Signs**: Route markers, Destination signs.

## Best Practices for Testing

- Ensure the traffic sign is the primary focus of the image.
- Use high-resolution images for better accuracy.
- Avoid extreme angles or motion blur.
- Ensure adequate lighting conditions.

## Safety Disclaimer

This tool is for educational and demonstration purposes only. Never rely solely on AI for real-world driving decisions. Always obey local traffic laws and maintain full attention on the road.
`;

export default function Documentation() {
  return (
    <div className="w-full max-w-7xl mx-auto px-8 py-12" id="docs">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl font-bold tracking-tight">Documentation</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Deep dive into the architecture, capabilities, and safety guidelines of the SignSense AI platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="bg-white border-border shadow-sm rounded-lg p-6">
          <Zap className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-lg font-bold mb-2">High Performance</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Optimized inference times for near-instant recognition across all categories.
          </p>
        </Card>
        <Card className="bg-white border-border shadow-sm rounded-lg p-6">
          <Shield className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-lg font-bold mb-2">Safety First</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Built with safety guidelines and driver assistance in mind.
          </p>
        </Card>
        <Card className="bg-white border-border shadow-sm rounded-lg p-6">
          <Cpu className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-lg font-bold mb-2">Advanced AI</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Powered by Gemini 1.5 Flash for superior visual understanding.
          </p>
        </Card>
      </div>

      <Card className="bg-white border-border shadow-sm rounded-lg overflow-hidden">
        <div className="bg-muted/30 border-b border-border px-6 py-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Technical Specifications
          </h3>
        </div>
        <div className="p-8 md:p-12">
          <div className="prose prose-slate max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground">
            <ReactMarkdown>{docsContent}</ReactMarkdown>
          </div>
        </div>
      </Card>
    </div>
  );
}
