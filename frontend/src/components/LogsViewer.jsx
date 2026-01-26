import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LogsViewer = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${API}/logs?limit=30`);
      setLogs(response.data);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    }
  };

  return (
    <Card className="bg-card border border-border rounded-none" data-testid="logs-viewer">
      <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
        <CardTitle className="flex items-center gap-2 text-lg font-bold font-mono uppercase tracking-tight">
          <FileText className="w-5 h-5 text-foreground" />
          NETWORK LOGS
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px]">
          {logs.length > 0 ? (
            <div className="p-4 space-y-2">
              {logs.map((log, index) => (
                <div 
                  key={index} 
                  className="border border-border p-3 bg-secondary/10 hover:bg-secondary/30 transition-all font-mono text-xs"
                  data-testid={`log-item-${index}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant="outline" 
                      className={log.label === 'malicious' ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-success/10 text-success border-success/20'}
                    >
                      {log.label?.toUpperCase()}
                    </Badge>
                    {log.attack_type && (
                      <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                        {log.attack_type}
                      </Badge>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                    <div>{log.source_ip} → {log.destination_ip}</div>
                    <div className="text-right">{log.protocol}:{log.port}</div>
                    <div>Size: {log.packet_size}B</div>
                    <div className="text-right">PPS: {log.packets_per_second?.toFixed(0)}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground font-mono text-sm">
              NO LOGS YET
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default LogsViewer;
