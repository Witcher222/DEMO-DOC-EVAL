import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  animated?: boolean;
  color?: string;
}

const sizes = {
  sm: { width: 60, strokeWidth: 6, fontSize: 'text-sm' },
  md: { width: 80, strokeWidth: 7, fontSize: 'text-lg' },
  lg: { width: 120, strokeWidth: 8, fontSize: 'text-2xl' },
  xl: { width: 180, strokeWidth: 10, fontSize: 'text-4xl' },
};

export function ScoreGauge({ 
  score, 
  size = 'md', 
  showLabel = true, 
  animated = true,
  color 
}: ScoreGaugeProps) {
  const { width, strokeWidth, fontSize } = sizes[size];
  const radius = (width - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = () => {
    if (color) return color;
    if (score >= 80) return 'hsl(var(--success))';
    if (score >= 60) return 'hsl(var(--warning))';
    return 'hsl(var(--destructive))';
  };

  const getGrade = () => {
    if (score >= 85) return 'A';
    if (score >= 70) return 'B';
    if (score >= 55) return 'C';
    if (score >= 40) return 'D';
    return 'F';
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={width} height={width} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <motion.circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke={getScoreColor()}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={animated ? { strokeDashoffset: circumference } : { strokeDashoffset: offset }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span 
            className={cn("font-bold text-foreground", fontSize)}
            initial={animated ? { opacity: 0, scale: 0.5 } : {}}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            {Math.round(score)}
          </motion.span>
          {size !== 'sm' && (
            <motion.span 
              className="text-xs text-muted-foreground font-medium"
              initial={animated ? { opacity: 0 } : {}}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 1 }}
            >
              / 100
            </motion.span>
          )}
        </div>
      )}
    </div>
  );
}

interface ScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function ScoreBadge({ score, size = 'md' }: ScoreBadgeProps) {
  const getScoreStyles = () => {
    if (score >= 80) return 'bg-success-light text-success';
    if (score >= 60) return 'bg-warning-light text-warning';
    return 'bg-destructive-light text-destructive';
  };

  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span className={cn(
      "inline-flex items-center rounded-full font-semibold",
      getScoreStyles(),
      sizeStyles[size]
    )}>
      {score.toFixed(1)}%
    </span>
  );
}

interface RecommendationBadgeProps {
  recommendation: 'APPROVE' | 'NEEDS REVIEW' | 'REJECT';
  size?: 'sm' | 'md' | 'lg';
}

export function RecommendationBadge({ recommendation, size = 'md' }: RecommendationBadgeProps) {
  const styles = {
    'APPROVE': 'bg-success text-success-foreground',
    'NEEDS REVIEW': 'bg-warning text-warning-foreground',
    'REJECT': 'bg-destructive text-destructive-foreground',
  };

  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <span className={cn(
      "inline-flex items-center rounded-full font-bold uppercase tracking-wide",
      styles[recommendation],
      sizeStyles[size]
    )}>
      {recommendation}
    </span>
  );
}

interface GradeBadgeProps {
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  size?: 'sm' | 'md' | 'lg';
}

export function GradeBadge({ grade, size = 'md' }: GradeBadgeProps) {
  const gradeStyles = {
    'A': 'bg-success text-success-foreground',
    'B': 'bg-primary text-primary-foreground',
    'C': 'bg-warning text-warning-foreground',
    'D': 'bg-orange-500 text-white',
    'F': 'bg-destructive text-destructive-foreground',
  };

  const sizeStyles = {
    sm: 'text-lg w-8 h-8',
    md: 'text-xl w-10 h-10',
    lg: 'text-3xl w-14 h-14',
  };

  return (
    <div className={cn(
      "inline-flex items-center justify-center rounded-xl font-bold",
      gradeStyles[grade],
      sizeStyles[size]
    )}>
      {grade}
    </div>
  );
}
