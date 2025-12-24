import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EvaluationModule } from '@/types/evaluation';
import { ChevronDown, CheckCircle, XCircle, Lightbulb, TrendingUp } from 'lucide-react';

interface ResultCardProps {
  module: EvaluationModule;
  index: number;
}

const colorClasses: Record<string, { bg: string; border: string; accent: string }> = {
  novelty: { bg: 'bg-purple-50', border: 'border-purple-200', accent: 'text-purple-600' },
  technical: { bg: 'bg-cyan-50', border: 'border-cyan-200', accent: 'text-cyan-600' },
  financial: { bg: 'bg-emerald-50', border: 'border-emerald-200', accent: 'text-emerald-600' },
  impact: { bg: 'bg-orange-50', border: 'border-orange-200', accent: 'text-orange-600' },
  commercialization: { bg: 'bg-violet-50', border: 'border-violet-200', accent: 'text-violet-600' },
  team: { bg: 'bg-rose-50', border: 'border-rose-200', accent: 'text-rose-600' },
};

export function ResultCard({ module, index }: ResultCardProps) {
  const [isExpanded, setIsExpanded] = useState(index === 0);
  const colors = colorClasses[module.id] || colorClasses.novelty;
  
  const scoreColor = module.score >= 0.8 ? 'text-success' : module.score >= 0.6 ? 'text-warning' : 'text-destructive';
  const scoreBg = module.score >= 0.8 ? 'bg-success-light' : module.score >= 0.6 ? 'bg-warning-light' : 'bg-destructive-light';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={cn(
        "rounded-xl border overflow-hidden transition-all duration-300",
        isExpanded ? "shadow-lg" : "shadow-card hover:shadow-elevated",
        "bg-card border-border"
      )}
    >
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 flex items-center gap-4 text-left hover:bg-muted/30 transition-colors"
      >
        {/* Icon */}
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0",
          colors.bg
        )}>
          {module.icon}
        </div>

        {/* Title and score */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground">{module.name}</h3>
          <div className="flex items-center gap-3 mt-1">
            <span className={cn("text-lg font-bold", scoreColor)}>
              {Math.round(module.score * 100)}%
            </span>
            <div className="flex-1 h-2 bg-muted rounded-full max-w-32">
              <div 
                className={cn("h-full rounded-full", scoreBg.replace('-light', ''))}
                style={{ width: `${module.score * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">
              Confidence: {Math.round(module.confidence * 100)}%
            </span>
          </div>
        </div>

        {/* Expand icon */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 space-y-5 border-t border-border mt-2">
              {/* Explanation */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Analysis
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {module.explanation}
                </p>
              </div>

              {/* Strengths and Weaknesses */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className={cn("p-4 rounded-lg", "bg-success-light/50")}>
                  <h4 className="text-sm font-semibold text-success mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Strengths
                  </h4>
                  <ul className="space-y-2">
                    {module.strengths.map((strength, i) => (
                      <li key={i} className="text-sm text-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className={cn("p-4 rounded-lg", "bg-destructive-light/50")}>
                  <h4 className="text-sm font-semibold text-destructive mb-3 flex items-center gap-2">
                    <XCircle className="w-4 h-4" />
                    Weaknesses
                  </h4>
                  <ul className="space-y-2">
                    {module.weaknesses.map((weakness, i) => (
                      <li key={i} className="text-sm text-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommendations */}
              <div className={cn("p-4 rounded-lg", "bg-accent")}>
                <h4 className="text-sm font-semibold text-accent-foreground mb-3 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  Recommendations
                </h4>
                <ul className="space-y-2">
                  {module.recommendations.map((rec, i) => (
                    <li key={i} className="text-sm text-foreground flex items-start gap-2">
                      <span className="text-primary font-medium">{i + 1}.</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
