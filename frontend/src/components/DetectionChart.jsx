import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DetectionChart = () => {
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
      console.error('Failed to fetch ML metrics:', error);
    }
  };

  const chartData = metrics && !metrics.error ? [
    { name: 'Accuracy', value: (metrics.accuracy * 100).toFixed(1) },
    { name: 'Precision', value: (metrics.precision * 100).toFixed(1) },
    { name: 'Recall', value: (metrics.recall * 100).toFixed(1) },
    { name: 'F1-Score', value: (metrics.f1_score * 100).toFixed(1) }
  ] : [];

  return (
    <Card className="bg-card border border-border rounded-none" data-testid="detection-metrics-chart">
      <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
        <CardTitle className="flex items-center gap-2 text-lg font-bold font-mono uppercase tracking-tight">
          <Shield className="w-5 h-5 text-primary" />
          ML PERFORMANCE
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis dataKey="name" stroke="#888888" style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} />
              <YAxis stroke="#888888" style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0A0A0B',
                  border: '1px solid #333333',
                  borderRadius: '0',
                  fontFamily: 'JetBrains Mono'
                }}
              />
              <Bar dataKey="value" fill="#00F0FF" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[250px] flex items-center justify-center text-muted-foreground font-mono text-sm">
            NO MODEL TRAINED YET
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DetectionChart;
