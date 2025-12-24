import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { ResultCard } from '@/components/ResultCard';
import { ScoreGauge, RecommendationBadge, GradeBadge } from '@/components/ScoreGauge';
import { EvaluationResult } from '@/types/evaluation';
import { 
  Download, 
  FileText, 
  Calendar, 
  AlertTriangle, 
  Lightbulb,
  Users,
  TrendingUp,
  ArrowLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import jsPDF from 'jspdf';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result as EvaluationResult | undefined;

  if (!result) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">No Results Found</h2>
          <p className="text-muted-foreground mb-6">Please upload a document to see evaluation results.</p>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
          >
            Go to Upload
          </button>
        </div>
      </div>
    );
  }

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const margin = 20;
    let yPos = margin;

    // Title
    doc.setFontSize(24);
    doc.setTextColor(37, 99, 235);
    doc.text('AI Document Evaluation Report', margin, yPos);
    yPos += 15;

    // Document info
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Document: ${result.documentName}`, margin, yPos);
    yPos += 7;
    doc.text(`Date: ${new Date(result.evaluationDate).toLocaleDateString()}`, margin, yPos);
    yPos += 15;

    // Score summary
    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text(`Final Score: ${result.finalScore.toFixed(1)}/100`, margin, yPos);
    yPos += 10;
    doc.setFontSize(14);
    doc.text(`Grade: ${result.grade} | Recommendation: ${result.recommendation}`, margin, yPos);
    yPos += 15;

    // Executive Summary
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    doc.text('Executive Summary', margin, yPos);
    yPos += 8;
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const summaryLines = doc.splitTextToSize(result.executiveSummary, 170);
    doc.text(summaryLines, margin, yPos);
    yPos += summaryLines.length * 5 + 10;

    // Module scores
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    doc.text('Module Scores', margin, yPos);
    yPos += 10;

    result.modules.forEach((module) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = margin;
      }
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text(`${module.icon} ${module.name}: ${Math.round(module.score * 100)}%`, margin, yPos);
      yPos += 7;
    });

    // Key findings
    if (yPos > 240) {
      doc.addPage();
      yPos = margin;
    }
    yPos += 10;
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    doc.text('Key Findings', margin, yPos);
    yPos += 8;
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    result.keyFindings.forEach((finding, i) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = margin;
      }
      const lines = doc.splitTextToSize(`${i + 1}. ${finding}`, 170);
      doc.text(lines, margin, yPos);
      yPos += lines.length * 5 + 3;
    });

    doc.save(`evaluation_report_${result.id}.pdf`);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onUploadClick={() => navigate('/')} />

      <main className="container mx-auto px-4 py-8">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Upload
        </motion.button>

        {/* Summary Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border shadow-lg p-6 md:p-8 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Score gauge */}
            <div className="flex flex-col items-center lg:items-start gap-4">
              <ScoreGauge score={result.finalScore} size="xl" />
              <div className="flex items-center gap-3">
                <GradeBadge grade={result.grade} size="lg" />
                <RecommendationBadge recommendation={result.recommendation} size="lg" />
              </div>
            </div>

            {/* Right: Details */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                    <FileText className="w-4 h-4" />
                    {result.documentName}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                    Evaluation Complete
                  </h1>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(result.evaluationDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>

                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Report
                </button>
              </div>

              {/* Executive Summary */}
              <div className="p-4 bg-muted/50 rounded-xl">
                <h3 className="font-semibold text-foreground mb-2">Executive Summary</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {result.executiveSummary}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Module Results */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Detailed Module Analysis
          </h2>
          <div className="grid gap-4">
            {result.modules.map((module, index) => (
              <ResultCard key={module.id} module={module} index={index} />
            ))}
          </div>
        </motion.section>

        {/* Additional Insights */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Red Flags */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-xl border border-border shadow-card p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Red Flags & Concerns
            </h2>
            {result.redFlags.length > 0 ? (
              <div className="space-y-3">
                {result.redFlags.map((flag, index) => (
                  <div 
                    key={index}
                    className={cn(
                      "p-3 rounded-lg",
                      flag.severity === 'high' ? 'bg-destructive-light' :
                      flag.severity === 'medium' ? 'bg-warning-light' :
                      'bg-muted'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full uppercase",
                        flag.severity === 'high' ? 'bg-destructive text-destructive-foreground' :
                        flag.severity === 'medium' ? 'bg-warning text-warning-foreground' :
                        'bg-muted-foreground text-background'
                      )}>
                        {flag.severity}
                      </span>
                      <span className="font-medium text-foreground text-sm">{flag.title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{flag.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No significant red flags identified.</p>
            )}
          </motion.section>

          {/* Key Findings */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-xl border border-border shadow-card p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Key Findings
            </h2>
            <ul className="space-y-3">
              {result.keyFindings.map((finding, index) => (
                <li key={index} className="flex items-start gap-3">
                  <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{finding}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Similar Proposals and Budget */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Similar Proposals */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-xl border border-border shadow-card p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Similar Proposals
            </h2>
            <div className="space-y-3">
              {result.similarProposals.map((proposal) => (
                <div 
                  key={proposal.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">{proposal.title}</p>
                    <p className="text-xs text-muted-foreground">{proposal.date}</p>
                  </div>
                  <div className="flex items-center gap-4 ml-4">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-primary">{Math.round(proposal.similarity * 100)}%</p>
                      <p className="text-xs text-muted-foreground">similarity</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-foreground">{proposal.score.toFixed(1)}</p>
                      <p className="text-xs text-muted-foreground">score</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Budget Breakdown */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card rounded-xl border border-border shadow-card p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">Budget Breakdown</h2>
            <div className="space-y-3">
              {result.budgetBreakdown.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-foreground">{item.category}</span>
                    <span className="font-medium text-foreground">{formatCurrency(item.amount)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-10 text-right">
                      {item.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
              <span className="font-semibold text-foreground">Total Budget</span>
              <span className="font-bold text-lg text-primary">
                {formatCurrency(result.budgetBreakdown.reduce((sum, item) => sum + item.amount, 0))}
              </span>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
