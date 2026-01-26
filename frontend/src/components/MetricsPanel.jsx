import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MetricsPanel = () => {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await axios.get(`${API}/ml/metrics`);
      setMetrics(response.data);
    } catch (error) {
      console.error('Failed to fetch metrics:', error);
    }
  };

  return (
    <Card className="bg-card border border-border rounded-none" data-testid="metrics-panel">
      <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
        <CardTitle className="flex items-center gap-2 text-lg font-bold font-mono uppercase tracking-tight">
          <Activity className="w-5 h-5 text-primary" />
          METRICS
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {metrics && !metrics.error ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-xs font-mono uppercase tracking-wider opacity-70">Accuracy</span>
              <span className="text-lg font-bold font-mono text-primary" data-testid="accuracy-value">
                {(metrics.accuracy * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-xs font-mono uppercase tracking-wider opacity-70">Precision</span>
              <span className="text-lg font-bold font-mono text-primary" data-testid="precision-value">
                {(metrics.precision * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-xs font-mono uppercase tracking-wider opacity-70">Recall</span>
              <span className="text-lg font-bold font-mono text-primary" data-testid="recall-value">
                {(metrics.recall * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-xs font-mono uppercase tracking-wider opacity-70">F1-Score</span>
              <span className="text-lg font-bold font-mono text-primary" data-testid="f1-score-value">
                {(metrics.f1_score * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-xs font-mono uppercase tracking-wider opacity-70">Training Time</span>
              <span className="text-lg font-bold font-mono text-success" data-testid="training-time-value">
                {metrics.training_time?.toFixed(2)}s
              </span>
            </div>
          </div>
        ) : (
          <div className="h-[200px] flex items-center justify-center text-muted-foreground font-mono text-sm">
            NO METRICS AVAILABLE
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MetricsPanel;
