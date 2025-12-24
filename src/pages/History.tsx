import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { sampleEvaluations } from '@/data/mockData';
import { FileText, Calendar, ArrowRight, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function History() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredEvaluations = sampleEvaluations.filter(eval_ => 
    eval_.documentName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewResult = (result: typeof sampleEvaluations[0]) => {
    navigate('/results', { state: { result } });
  };

  const recommendationStyles = {
    'APPROVE': 'text-success bg-success-light',
    'NEEDS REVIEW': 'text-warning bg-warning-light',
    'REJECT': 'text-destructive bg-destructive-light',
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onUploadClick={() => navigate('/')} />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Evaluation History</h1>
              <p className="text-muted-foreground">View and manage your past evaluations</p>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search evaluations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-64 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Evaluations list */}
          <div className="space-y-4">
            {filteredEvaluations.length > 0 ? (
              filteredEvaluations.map((evaluation, index) => (
                <motion.div
                  key={evaluation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card rounded-xl border border-border shadow-card hover:shadow-elevated transition-all p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Document info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground truncate">{evaluation.documentName}</h3>
                        <div className="flex flex-wrap items-center gap-3 mt-1">
                          <span className={cn(
                            "text-xs font-medium px-2 py-0.5 rounded-full",
                            recommendationStyles[evaluation.recommendation]
                          )}>
                            {evaluation.recommendation}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(evaluation.evaluationDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Score and action */}
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground">{evaluation.finalScore.toFixed(1)}</div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{evaluation.grade}</div>
                        <div className="text-xs text-muted-foreground">Grade</div>
                      </div>
                      <button
                        onClick={() => handleViewResult(evaluation)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
                      >
                        View
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 md:grid-cols-6 gap-4">
                    {evaluation.modules.map((module) => (
                      <div key={module.id} className="text-center">
                        <span className="text-lg">{module.icon}</span>
                        <div className={cn(
                          "text-sm font-semibold mt-1",
                          module.score >= 0.8 ? "text-success" : 
                          module.score >= 0.6 ? "text-warning" : "text-destructive"
                        )}>
                          {Math.round(module.score * 100)}%
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No evaluations found</h3>
                <p className="text-muted-foreground">
                  {searchQuery ? 'Try a different search term' : 'Upload a document to get started'}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
