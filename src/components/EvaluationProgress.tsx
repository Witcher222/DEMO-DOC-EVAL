import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { FileSearch, Layers, Brain, FileCheck } from 'lucide-react';
import { moduleDefinitions } from '@/data/mockData';

interface EvaluationProgressProps {
  status: 'idle' | 'parsing' | 'extracting' | 'evaluating' | 'generating' | 'completed';
  currentModuleIndex: number;
  progress: number;
}

const steps = [
  { id: 'parsing', label: 'Parsing Document', icon: FileSearch },
  { id: 'extracting', label: 'Extracting Sections', icon: Layers },
  { id: 'evaluating', label: 'Running Evaluation', icon: Brain },
  { id: 'generating', label: 'Generating Report', icon: FileCheck },
];

export function EvaluationProgress({ status, currentModuleIndex, progress }: EvaluationProgressProps) {
  const getStepStatus = (stepId: string) => {
    const stepOrder = ['parsing', 'extracting', 'evaluating', 'generating'];
    const currentIndex = stepOrder.indexOf(status);
    const stepIndex = stepOrder.indexOf(stepId);
    
    if (status === 'completed') return 'completed';
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Overall progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Overall Progress</span>
          <span className="text-sm font-bold text-primary">{progress}%</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-primary-glow"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="relative">
        {/* Connection line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-4">
          {steps.map((step, index) => {
            const stepStatus = getStepStatus(step.id);
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-start gap-4"
              >
                {/* Icon circle */}
                <div className={cn(
                  "relative z-10 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300",
                  stepStatus === 'completed' ? "bg-success text-success-foreground" :
                  stepStatus === 'active' ? "bg-primary text-primary-foreground animate-pulse" :
                  "bg-muted text-muted-foreground"
                )}>
                  {stepStatus === 'active' ? (
                    <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "font-medium",
                      stepStatus === 'active' ? "text-primary" :
                      stepStatus === 'completed' ? "text-foreground" :
                      "text-muted-foreground"
                    )}>
                      {step.label}
                    </span>
                    {stepStatus === 'completed' && (
                      <span className="text-xs bg-success-light text-success px-2 py-0.5 rounded-full">
                        Done
                      </span>
                    )}
                  </div>

                  {/* Sub-progress for evaluation step */}
                  {step.id === 'evaluating' && status === 'evaluating' && (
                    <div className="mt-3 space-y-2">
                      {moduleDefinitions.map((module, modIndex) => (
                        <motion.div
                          key={module.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: modIndex * 0.05 }}
                          className={cn(
                            "flex items-center gap-3 p-2 rounded-lg text-sm",
                            modIndex < currentModuleIndex ? "bg-success-light/30" :
                            modIndex === currentModuleIndex ? "bg-accent" :
                            "bg-muted/30"
                          )}
                        >
                          <span className="text-lg">{module.icon}</span>
                          <span className={cn(
                            "flex-1",
                            modIndex <= currentModuleIndex ? "text-foreground" : "text-muted-foreground"
                          )}>
                            {module.name}
                          </span>
                          {modIndex < currentModuleIndex && (
                            <span className="text-success text-xs font-medium">✓</span>
                          )}
                          {modIndex === currentModuleIndex && (
                            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
