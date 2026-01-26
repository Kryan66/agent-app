import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AttackChart = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${API}/logs?limit=50`);
      const logs = response.data;
      
      const attackCounts = {};
      logs.forEach(log => {
        if (log.attack_type) {
          attackCounts[log.attack_type] = (attackCounts[log.attack_type] || 0) + 1;
        }
      });

      const data = Object.entries(attackCounts).map(([name, count]) => ({
        name,
        count
      }));

      setChartData(data);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    }
  };

  return (
    <Card className="bg-card border border-border rounded-none" data-testid="attack-frequency-chart">
      <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
        <CardTitle className="flex items-center gap-2 text-lg font-bold font-mono uppercase tracking-tight">
          <Activity className="w-5 h-5 text-destructive" />
          ATTACK FREQUENCY
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
            <XAxis dataKey="name" stroke="#888888" style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} />
            <YAxis stroke="#888888" style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0A0A0B',
                border: '1px solid #333333',
                borderRadius: '0',
                fontFamily: 'JetBrains Mono'
              }}
            />
            <Line type="monotone" dataKey="count" stroke="#FF003C" strokeWidth={2} dot={{ fill: '#FF003C', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default AttackChart;
