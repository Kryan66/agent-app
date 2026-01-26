import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AlertsFeed = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await axios.get(`${API}/alerts?limit=20`);
      setAlerts(response.data);
    } catch (error) {
      console.error('Failed to fetch alerts:', error);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-info/10 text-info border-info/20';
    }
  };

  return (
    <Card className="bg-card border border-border rounded-none" data-testid="alerts-feed">
      <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
        <CardTitle className="flex items-center gap-2 text-lg font-bold font-mono uppercase tracking-tight">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          LIVE ALERTS
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px]">
          {alerts.length > 0 ? (
            <div className="p-4 space-y-3">
              {alerts.map((alert, index) => (
                <div 
                  key={alert.id || index} 
                  className="border border-border p-3 bg-secondary/20 hover:bg-secondary/40 transition-all"
                  data-testid={`alert-item-${index}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                      {alert.severity?.toUpperCase()}
                    </Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-mono text-foreground">
                      <span className="text-destructive">{alert.attack_type}</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">
                      {alert.source_ip} → {alert.destination_ip}
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">
                      Confidence: {(alert.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground font-mono text-sm">
              NO ALERTS YET
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default AlertsFeed;
