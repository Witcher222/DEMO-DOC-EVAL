import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { sampleEvaluations } from '@/data/mockData';
import { BarChart3, TrendingUp, CheckCircle, XCircle, FileText, PieChart } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts';

export default function Statistics() {
  const navigate = useNavigate();

  // Calculate statistics from sample data
  const totalEvaluations = sampleEvaluations.length;
  const avgScore = sampleEvaluations.reduce((sum, e) => sum + e.finalScore, 0) / totalEvaluations;
  const approvedCount = sampleEvaluations.filter(e => e.recommendation === 'APPROVE').length;
  const reviewCount = sampleEvaluations.filter(e => e.recommendation === 'NEEDS REVIEW').length;
  const rejectedCount = sampleEvaluations.filter(e => e.recommendation === 'REJECT').length;

  // Module averages for radar chart
  const moduleAverages = sampleEvaluations[0].modules.map((_, index) => {
    const moduleName = sampleEvaluations[0].modules[index].name;
    const shortName = moduleName.split(' ')[0];
    const icon = sampleEvaluations[0].modules[index].icon;
    const avg = sampleEvaluations.reduce((sum, e) => sum + e.modules[index].score, 0) / totalEvaluations;
    return { name: shortName, fullName: moduleName, icon, value: Math.round(avg * 100), average: avg };
  });

  // Pie chart data
  const pieData = [
    { name: 'Approved', value: approvedCount, color: 'hsl(160, 84%, 39%)' },
    { name: 'Needs Review', value: reviewCount, color: 'hsl(38, 92%, 50%)' },
    { name: 'Rejected', value: rejectedCount, color: 'hsl(0, 84%, 60%)' },
  ].filter(d => d.value > 0);

  // Bar chart data - module scores per evaluation
  const barData = sampleEvaluations.map((eval_, index) => ({
    name: `Doc ${index + 1}`,
    score: eval_.finalScore,
    novelty: Math.round(eval_.modules[0].score * 100),
    technical: Math.round(eval_.modules[1].score * 100),
    financial: Math.round(eval_.modules[2].score * 100),
    impact: Math.round(eval_.modules[3].score * 100),
    commercial: Math.round(eval_.modules[4].score * 100),
    team: Math.round(eval_.modules[5].score * 100),
  }));

  // Score trend data (simulated historical data)
  const trendData = [
    { month: 'Jul', avgScore: 62, evaluations: 12 },
    { month: 'Aug', avgScore: 68, evaluations: 18 },
    { month: 'Sep', avgScore: 71, evaluations: 15 },
    { month: 'Oct', avgScore: 75, evaluations: 22 },
    { month: 'Nov', avgScore: 72, evaluations: 19 },
    { month: 'Dec', avgScore: Math.round(avgScore), evaluations: totalEvaluations },
  ];

  const statCards = [
    { label: 'Total Evaluations', value: totalEvaluations.toString(), icon: FileText, color: 'bg-primary text-primary-foreground' },
    { label: 'Average Score', value: avgScore.toFixed(1), icon: TrendingUp, color: 'bg-accent text-accent-foreground' },
    { label: 'Approved', value: approvedCount.toString(), icon: CheckCircle, color: 'bg-success-light text-success' },
    { label: 'Rejected', value: rejectedCount.toString(), icon: XCircle, color: 'bg-destructive-light text-destructive' },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-medium text-foreground mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onUploadClick={() => navigate('/')} />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-primary" />
              Evaluation Statistics
            </h1>
            <p className="text-muted-foreground">Comprehensive analytics and performance insights</p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl border border-border shadow-card p-5"
              >
                <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Score Trend Line Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-xl border border-border shadow-card p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Score Trend Over Time
              </h2>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="month" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    domain={[0, 100]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="avgScore" 
                    name="Avg Score"
                    stroke="hsl(217, 91%, 60%)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Recommendation Pie Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-xl border border-border shadow-card p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-primary" />
                Recommendation Distribution
              </h2>
              <ResponsiveContainer width="100%" height={280}>
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                </RechartsPieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Module Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-xl border border-border shadow-card p-6 mb-8"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">Module Performance Radar</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={moduleAverages}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis 
                    dataKey="name" 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <PolarRadiusAxis 
                    angle={30} 
                    domain={[0, 100]} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                  />
                  <Radar
                    name="Average Score"
                    dataKey="value"
                    stroke="hsl(217, 91%, 60%)"
                    fill="hsl(217, 91%, 60%)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
              
              {/* Module breakdown list */}
              <div className="space-y-3">
                <h3 className="font-medium text-foreground mb-4">Average Scores by Module</h3>
                {moduleAverages.map((module, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-xl w-8">{module.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-foreground truncate">{module.fullName}</span>
                        <span className={`text-sm font-bold ${
                          module.value >= 80 ? 'text-success' :
                          module.value >= 60 ? 'text-warning' : 'text-destructive'
                        }`}>
                          {module.value}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            module.value >= 80 ? 'bg-success' :
                            module.value >= 60 ? 'bg-warning' : 'bg-destructive'
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${module.value}%` }}
                          transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Module Comparison Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card rounded-xl border border-border shadow-card p-6 mb-8"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">Document Score Comparison</h2>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={barData} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="novelty" name="Novelty" fill="hsl(280, 67%, 54%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="technical" name="Technical" fill="hsl(199, 89%, 48%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="financial" name="Financial" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="impact" name="Impact" fill="hsl(25, 95%, 53%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="commercial" name="Commercial" fill="hsl(262, 83%, 58%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="team" name="Team" fill="hsl(340, 82%, 52%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Score Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card rounded-xl border border-border shadow-card p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Evaluations by Score Range</h2>
            <div className="grid grid-cols-5 gap-4">
              {[
                { range: '0-40', label: 'Poor', count: sampleEvaluations.filter(e => e.finalScore < 40).length, color: 'bg-destructive' },
                { range: '40-55', label: 'Below Avg', count: sampleEvaluations.filter(e => e.finalScore >= 40 && e.finalScore < 55).length, color: 'bg-orange-500' },
                { range: '55-70', label: 'Average', count: sampleEvaluations.filter(e => e.finalScore >= 55 && e.finalScore < 70).length, color: 'bg-warning' },
                { range: '70-85', label: 'Good', count: sampleEvaluations.filter(e => e.finalScore >= 70 && e.finalScore < 85).length, color: 'bg-primary' },
                { range: '85-100', label: 'Excellent', count: sampleEvaluations.filter(e => e.finalScore >= 85).length, color: 'bg-success' },
              ].map((bucket, index) => (
                <motion.div
                  key={bucket.range}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="text-center p-4 rounded-lg bg-muted/50"
                >
                  <div className={`w-12 h-12 ${bucket.color} rounded-xl mx-auto mb-3 flex items-center justify-center text-white text-xl font-bold`}>
                    {bucket.count}
                  </div>
                  <div className="text-sm font-medium text-foreground">{bucket.label}</div>
                  <div className="text-xs text-muted-foreground">{bucket.range}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
