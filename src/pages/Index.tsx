import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { DocumentUpload } from '@/components/DocumentUpload';
import { EvaluationProgress } from '@/components/EvaluationProgress';
import { useEvaluation } from '@/hooks/useEvaluation';
import { sampleEvaluations } from '@/data/mockData';
import { FileText, Sparkles, Shield, Zap, Clock, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const Index = () => {
  const navigate = useNavigate();
  const { state, startEvaluation, loadSampleEvaluation } = useEvaluation();
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleUpload = useCallback(async (file: File) => {
    setIsEvaluating(true);
    const result = await startEvaluation(file);
    if (result) {
      // Small delay before navigating to show completion
      setTimeout(() => {
        navigate('/results', { state: { result } });
      }, 500);
    }
  }, [startEvaluation, navigate]);

  const handleSampleClick = (index: number) => {
    loadSampleEvaluation(sampleEvaluations[index]);
    navigate('/results', { state: { result: sampleEvaluations[index] } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!isEvaluating ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <section className="text-center max-w-3xl mx-auto pt-8 pb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6"
                >
                  <Sparkles className="w-4 h-4" />
                  AI-Powered Research Proposal Analysis
                </motion.div>
                
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight"
                >
                  Evaluate Your Research<br />
                  <span className="gradient-text">Proposals Instantly</span>
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg text-muted-foreground max-w-2xl mx-auto"
                >
                  Get comprehensive evaluation across 6 key dimensions with detailed scores, 
                  strengths, weaknesses, and actionable recommendations.
                </motion.p>
              </section>

              {/* Upload Section */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <DocumentUpload onUpload={handleUpload} isProcessing={false} />
              </motion.section>

              {/* Features */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              >
                <FeatureCard
                  icon={Zap}
                  title="6 Evaluation Modules"
                  description="Comprehensive analysis across novelty, technical feasibility, financial viability, impact, commercialization, and team."
                />
                <FeatureCard
                  icon={Shield}
                  title="Detailed Reports"
                  description="Get actionable insights with strengths, weaknesses, recommendations, and red flags identified."
                />
                <FeatureCard
                  icon={Clock}
                  title="Fast Processing"
                  description="Receive complete evaluation results in under 30 seconds with AI-powered analysis."
                />
              </motion.section>

              {/* Sample Evaluations */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="max-w-4xl mx-auto"
              >
                <h2 className="text-xl font-semibold text-foreground text-center mb-6">
                  Or explore sample evaluations
                </h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {sampleEvaluations.map((sample, index) => (
                    <SampleCard
                      key={sample.id}
                      name={sample.documentName}
                      score={sample.finalScore}
                      recommendation={sample.recommendation}
                      onClick={() => handleSampleClick(index)}
                    />
                  ))}
                </div>
              </motion.section>
            </motion.div>
          ) : (
            <motion.div
              key="evaluating"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-12"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">Evaluating Your Proposal</h2>
                <p className="text-muted-foreground">Please wait while we analyze your document...</p>
              </div>
              <EvaluationProgress 
                status={state.status}
                currentModuleIndex={state.currentModuleIndex}
                progress={state.progress}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-elevated transition-all">
      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

interface SampleCardProps {
  name: string;
  score: number;
  recommendation: 'APPROVE' | 'NEEDS REVIEW' | 'REJECT';
  onClick: () => void;
}

function SampleCard({ name, score, recommendation, onClick }: SampleCardProps) {
  const recommendationStyles = {
    'APPROVE': 'text-success bg-success-light',
    'NEEDS REVIEW': 'text-warning bg-warning-light',
    'REJECT': 'text-destructive bg-destructive-light',
  };

  return (
    <button
      onClick={onClick}
      className="group p-4 rounded-xl bg-card border border-border shadow-card hover:shadow-elevated hover:border-primary/50 transition-all text-left"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm truncate">{name}</p>
          <span className={cn(
            "inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-1",
            recommendationStyles[recommendation]
          )}>
            {recommendation}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-foreground">{score.toFixed(1)}</span>
          <span className="text-sm text-muted-foreground">/ 100</span>
        </div>
        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}

export default Index;
