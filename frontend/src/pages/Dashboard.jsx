import { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Shield, Brain, Zap, AlertTriangle, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import AttackChart from '../components/AttackChart';
import DetectionChart from '../components/DetectionChart';
import RLChart from '../components/RLChart';
import AlertsFeed from '../components/AlertsFeed';
import LogsViewer from '../components/LogsViewer';
import MetricsPanel from '../components/MetricsPanel';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const [dashboardStats, setDashboardStats] = useState(null);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [mlTrained, setMlTrained] = useState(false);
  const [rlTraining, setRlTraining] = useState(false);
  const [intensity, setIntensity] = useState('medium');

  useEffect(() => {
    fetchDashboardStats();
    const interval = setInterval(fetchDashboardStats, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/stats`);
      setDashboardStats(response.data);
      setSimulationRunning(response.data.simulation_status?.is_running || false);
      setMlTrained(response.data.ml_trained || false);
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    }
  };

  const handleStartSimulation = async () => {
    try {
      await axios.post(`${API}/simulation/start`, {
        intensity: intensity,
        attack_types: ['DoS', 'Port Scan', 'Brute Force', 'Malware Beacon']
      });
      setSimulationRunning(true);
    } catch (error) {
      console.error('Failed to start simulation:', error);
    }
  };

  const handleStopSimulation = async () => {
    try {
      await axios.post(`${API}/simulation/stop`);
      setSimulationRunning(false);
    } catch (error) {
      console.error('Failed to stop simulation:', error);
    }
  };

  const handleTrainML = async () => {
    try {
      await axios.post(`${API}/ml/train`, { num_logs: 1000 });
      setMlTrained(true);
    } catch (error) {
      console.error('Failed to train ML model:', error);
    }
  };

  const handleTrainRL = async () => {
    try {
      setRlTraining(true);
      await axios.post(`${API}/rl/train`, { timesteps: 10000 });
      setTimeout(() => setRlTraining(false), 2000);
    } catch (error) {
      console.error('Failed to train RL agent:', error);
      setRlTraining(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <header className="border-b border-border pb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase text-primary" data-testid="dashboard-title">
                CYBERDEFENSE_E1
              </h1>
              <p className="text-sm text-muted-foreground mt-2 font-mono uppercase tracking-wider">
                Advanced Threat Detection & Response System
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge 
                variant="outline" 
                className="bg-success/10 text-success border-success/20 px-3 py-1.5"
                data-testid="system-status-badge"
              >
                <Activity className="w-3 h-3 mr-1.5" />
                SYSTEM ACTIVE
              </Badge>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-6">
          <Card className="col-span-12 lg:col-span-4 bg-card border border-border rounded-none" data-testid="red-team-control">
            <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
              <CardTitle className="flex items-center gap-2 text-xl font-bold font-mono uppercase tracking-tight">
                <Target className="w-5 h-5 text-destructive" />
                <span className="text-destructive">RED TEAM</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono uppercase tracking-wider opacity-70">Status</span>
                <Badge 
                  variant="outline"
                  className={simulationRunning ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-muted text-muted-foreground border-border'}
                  data-testid="simulation-status-badge"
                >
                  {simulationRunning ? 'ACTIVE' : 'IDLE'}
                </Badge>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider opacity-70">Intensity</label>
                <div className="flex gap-2">
                  {['low', 'medium', 'high'].map((level) => (
                    <Button
                      key={level}
                      variant="outline"
                      size="sm"
                      onClick={() => setIntensity(level)}
                      className={`flex-1 rounded-none font-mono uppercase text-xs ${
                        intensity === level ? 'bg-destructive/20 border-destructive text-destructive' : ''
                      }`}
                      data-testid={`intensity-${level}-btn`}
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              {!simulationRunning ? (
                <Button 
                  onClick={handleStartSimulation}
                  className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-none font-mono uppercase tracking-widest text-xs h-10 shadow-[0_0_10px_rgba(255,0,60,0.4)]"
                  data-testid="start-simulation-btn"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  LAUNCH ATTACKS
                </Button>
              ) : (
                <Button 
                  onClick={handleStopSimulation}
                  variant="outline"
                  className="w-full border-destructive/50 text-destructive hover:bg-destructive/10 rounded-none font-mono uppercase tracking-widest text-xs h-10"
                  data-testid="stop-simulation-btn"
                >
                  TERMINATE
                </Button>
              )}

              {dashboardStats && (
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider opacity-70">Logs</div>
                    <div className="text-2xl font-bold font-mono text-destructive" data-testid="logs-count">
                      {dashboardStats.simulation_status?.logs_generated || 0}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider opacity-70">Attacks</div>
                    <div className="text-2xl font-bold font-mono text-destructive" data-testid="attacks-count">
                      {dashboardStats.simulation_status?.attacks_launched || 0}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-4 bg-card border border-border rounded-none" data-testid="blue-team-control">
            <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
              <CardTitle className="flex items-center gap-2 text-xl font-bold font-mono uppercase tracking-tight">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-primary">BLUE TEAM</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono uppercase tracking-wider opacity-70">ML Model</span>
                <Badge 
                  variant="outline"
                  className={mlTrained ? 'bg-primary/10 text-primary border-primary/20' : 'bg-muted text-muted-foreground border-border'}
                  data-testid="ml-status-badge"
                >
                  {mlTrained ? 'TRAINED' : 'UNTRAINED'}
                </Badge>
              </div>

              <Button 
                onClick={handleTrainML}
                disabled={mlTrained}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-mono uppercase tracking-widest text-xs h-10 shadow-[0_0_10px_rgba(0,240,255,0.4)]"
                data-testid="train-ml-btn"
              >
                <Brain className="w-4 h-4 mr-2" />
                {mlTrained ? 'MODEL READY' : 'TRAIN DETECTOR'}
              </Button>

              {dashboardStats && (
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider opacity-70">Alerts</div>
                    <div className="text-2xl font-bold font-mono text-primary" data-testid="alerts-count">
                      {dashboardStats.total_alerts || 0}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider opacity-70">Threats</div>
                    <div className="text-2xl font-bold font-mono text-primary" data-testid="threats-count">
                      {dashboardStats.malicious_logs || 0}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-4 bg-card border border-border rounded-none" data-testid="rl-agent-control">
            <CardHeader className="border-b border-border p-4 bg-secondary/30 backdrop-blur-sm">
              <CardTitle className="flex items-center gap-2 text-xl font-bold font-mono uppercase tracking-tight">
                <Brain className="w-5 h-5 text-success" />
                <span className="text-success">RL AGENT</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono uppercase tracking-wider opacity-70">Status</span>
                <Badge 
                  variant="outline"
                  className={rlTraining ? 'bg-success/10 text-success border-success/20 animate-pulse' : 'bg-muted text-muted-foreground border-border'}
                  data-testid="rl-status-badge"
                >
                  {rlTraining ? 'TRAINING' : 'IDLE'}
                </Badge>
              </div>

              <Button 
                onClick={handleTrainRL}
                disabled={rlTraining}
                className="w-full bg-success text-black hover:bg-success/90 rounded-none font-mono uppercase tracking-widest text-xs h-10 shadow-[0_0_10px_rgba(5,255,161,0.4)]"
                data-testid="train-rl-btn"
              >
                <Zap className="w-4 h-4 mr-2" />
                {rlTraining ? 'TRAINING...' : 'START TRAINING'}
              </Button>

              <div className="pt-3 border-t border-border">
                <div className="text-xs font-mono uppercase tracking-wider opacity-70 mb-2">Optimization</div>
                <div className="text-sm text-foreground/80">
                  PPO algorithm adapting defense strategies based on attack patterns
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <AttackChart />
            <DetectionChart />
            <RLChart />
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
            <AlertsFeed />
            <MetricsPanel />
          </div>
        </div>

        <LogsViewer />
      </div>
    </div>
  );
};

export default Dashboard;
