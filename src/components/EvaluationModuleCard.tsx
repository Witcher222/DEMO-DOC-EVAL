import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EvaluationModule } from '@/types/evaluation';
import { Loader2, CheckCircle2, Clock } from 'lucide-react';

interface EvaluationModuleCardProps {
  module: Omit<EvaluationModule, 'explanation' | 'strengths' | 'weaknesses' | 'recommendations'> & {
    explanation?: string;
    strengths?: string[];
    weaknesses?: string[];
    recommendations?: string[];
  };
  index: number;
  isActive?: boolean;
}

const colorClasses: Record<string, { bg: string; border: string; icon: string }> = {
  novelty: { bg: 'bg-purple-100', border: 'border-purple-300', icon: 'text-purple-600' },
  technical: { bg: 'bg-cyan-100', border: 'border-cyan-300', icon: 'text-cyan-600' },
  financial: { bg: 'bg-emerald-100', border: 'border-emerald-300', icon: 'text-emerald-600' },
  impact: { bg: 'bg-orange-100', border: 'border-orange-300', icon: 'text-orange-600' },
  commercialization: { bg: 'bg-violet-100', border: 'border-violet-300', icon: 'text-violet-600' },
  team: { bg: 'bg-rose-100', border: 'border-rose-300', icon: 'text-rose-600' },
};

export function EvaluationModuleCard({ module, index, isActive = false }: EvaluationModuleCardProps) {
  const colors = colorClasses[module.id] || colorClasses.novelty;
  
  const getStatusIcon = () => {
    switch (module.status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-success" />;
      case 'evaluating':
        return <Loader2 className="w-5 h-5 text-primary animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusText = () => {
    switch (module.status) {
      case 'completed':
        return 'Completed';
      case 'evaluating':
        return 'Evaluating...';
      default:
        return 'Pending';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={cn(
        "relative p-5 rounded-xl border transition-all duration-300",
        isActive ? "bg-accent border-primary shadow-lg ring-2 ring-primary/20" : "bg-card border-border shadow-card hover:shadow-elevated"
      )}
    >
      {/* Pulsing indicator for active module */}
      {isActive && (
        <div className="absolute top-4 right-4">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center text-2xl",
          colors.bg
        )}>
          {module.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground truncate">{module.name}</h3>
            {module.status === 'completed' && (
              <span className={cn(
                "text-lg font-bold",
                module.score >= 0.8 ? "text-success" : module.score >= 0.6 ? "text-warning" : "text-destructive"
              )}>
                {Math.round(module.score * 100)}%
              </span>
            )}
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-muted rounded-full overflow-hidden mb-3">
            <motion.div
              className={cn(
                "h-full rounded-full",
                module.status === 'completed' 
                  ? module.score >= 0.8 ? "bg-success" : module.score >= 0.6 ? "bg-warning" : "bg-destructive"
                  : module.status === 'evaluating' ? "bg-primary" : "bg-muted-foreground/30"
              )}
              initial={{ width: 0 }}
              animate={{ 
                width: module.status === 'completed' 
                  ? `${module.score * 100}%` 
                  : module.status === 'evaluating' 
                    ? '60%' 
                    : '0%' 
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className={cn(
              "text-sm font-medium",
              module.status === 'completed' ? "text-success" : 
              module.status === 'evaluating' ? "text-primary" : "text-muted-foreground"
            )}>
              {getStatusText()}
            </span>
            
            {module.status === 'completed' && (
              <span className="ml-auto text-xs text-muted-foreground">
                Confidence: {Math.round(module.confidence * 100)}%
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
