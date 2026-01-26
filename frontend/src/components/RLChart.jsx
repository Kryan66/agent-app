import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Brain } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const RLChart = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchRLMetrics();
    const interval = setInterval(fetchRLMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchRLMetrics = async () => {
    try {
      const response = await axios.get(`${API}/rl/metrics?limit=50`);
      const metrics = response.data.reverse();
      setChartData(metrics);
    } catch (error) {
      console.error('Failed to fetch RL metrics:', error);
    }
  };

  return (
    <Card className="bg-card border border-border rounded-none" data-testid="rl-rewards-chart">
      <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
        <CardTitle className="flex items-center gap-2 text-lg font-bold font-mono uppercase tracking-tight">
          <Brain className="w-5 h-5 text-success" />
          RL TRAINING PROGRESS
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis dataKey="episode" stroke="#888888" style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} />
              <YAxis stroke="#888888" style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0A0A0B',
                  border: '1px solid #333333',
                  borderRadius: '0',
                  fontFamily: 'JetBrains Mono'
                }}
              />
              <Line type="monotone" dataKey="reward" stroke="#05FFA1" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="avg_reward" stroke="#FFD600" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[250px] flex items-center justify-center text-muted-foreground font-mono text-sm">
            NO RL TRAINING DATA YET
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RLChart;
