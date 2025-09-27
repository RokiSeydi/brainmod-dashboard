import { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Users, Brain, Heart, Shield, Bell, Home, FileText, Settings, ChevronDown, X, Moon, ArrowLeft, Send, Bot, Lightbulb, FileDown, AlertTriangle, Eye, EyeOff, RotateCcw, Save, Activity } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard = () => {
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeNavItem, setActiveNavItem] = useState('Dashboard');
  const [showDetailedProfile, setShowDetailedProfile] = useState(false);
  const [showAiCopilot, setShowAiCopilot] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiConversation, setAiConversation] = useState<any[]>([]);
  const [showSettings, setShowSettings] = useState(false);
  const [dashboardSettings, setDashboardSettings] = useState({
    metricPriority: ['mood', 'sleep', 'hrv'],
    sensitiveDataVisible: false,
    aiAlertFrequency: 'medium',
    showPatientPhotos: true,
    compactView: false
  });

  // Mock patient data with enhanced metrics
  const patients = [
    {
      id: 1,
      name: "Sarah Chen",
      photo: "https://images.unsplash.com/photo-1494790108755-2616c669e9e8?w=80&h=80&fit=crop&crop=face",
      age: 28,
      lastSession: "2 days ago",
      riskLevel: "low",
      primaryConcern: "Anxiety",
      trend: "improving",
      nextAppointment: "Tomorrow 2:00 PM",
      aiInsight: "Patient showing consistent progress with CBT techniques. Recent sleep improvement noted.",
      sessions: 12,
      adherence: 85,
      moodTrend: 75,
      sleepHours: 7.2,
      hrv: 42,
      urgencyScore: 2
    },
    {
      id: 2,
      name: "Marcus Johnson",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      age: 35,
      lastSession: "1 week ago",
      riskLevel: "medium",
      primaryConcern: "Depression",
      trend: "stable",
      nextAppointment: "Friday 10:00 AM",
      aiInsight: "Mood tracking shows gradual stabilization. Consider adjusting medication timing.",
      sessions: 8,
      adherence: 72,
      moodTrend: 45,
      sleepHours: 5.8,
      hrv: 28,
      urgencyScore: 5
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      age: 42,
      lastSession: "3 days ago",
      riskLevel: "high",
      primaryConcern: "PTSD",
      trend: "concerning",
      nextAppointment: "Today 4:00 PM",
      aiInsight: "Recent triggers identified. Immediate follow-up recommended within 48 hours.",
      sessions: 15,
      adherence: 91,
      moodTrend: 25,
      sleepHours: 4.2,
      hrv: 18,
      urgencyScore: 9
    },
    {
      id: 4,
      name: "David Kim",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      age: 31,
      lastSession: "5 days ago",
      riskLevel: "low",
      primaryConcern: "Stress Management",
      trend: "improving",
      nextAppointment: "Monday 11:00 AM",
      aiInsight: "Work-life balance strategies showing positive results. Stress levels decreasing.",
      sessions: 6,
      adherence: 88,
      moodTrend: 68,
      sleepHours: 6.9,
      hrv: 38,
      urgencyScore: 3
    }
  ];

  // AI Alerts data
  const aiAlerts = [
    {
      id: 1,
      patientName: "Elena Rodriguez",
      type: "critical",
      message: "Mood dropped 35% since last week - immediate attention needed",
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      patientName: "Marcus Johnson",
      type: "warning",
      message: "Sleep pattern disrupted for 4 consecutive days",
      timestamp: "1 day ago"
    },
    {
      id: 3,
      patientName: "Sarah Chen",
      type: "positive",
      message: "Significant improvement in anxiety scores over past month",
      timestamp: "3 hours ago"
    }
  ];

  const navItems = [
    { name: 'Dashboard', icon: Home },
    { name: 'Patients', icon: Users },
    { name: 'Reports', icon: FileText },
    { name: 'Settings', icon: Settings }
  ];

  const getRiskColor = (level: string) => {
    switch(level) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getMetricColor = (value: number, type: string) => {
    if (type === 'mood') {
      if (value >= 70) return 'text-green-600';
      if (value >= 40) return 'text-yellow-600';
      return 'text-red-600';
    }
    if (type === 'sleep') {
      if (value >= 7) return 'text-green-600';
      if (value >= 6) return 'text-yellow-600';
      return 'text-red-600';
    }
    if (type === 'hrv') {
      if (value >= 35) return 'text-green-600';
      if (value >= 25) return 'text-yellow-600';
      return 'text-red-600';
    }
    return 'text-gray-600';
  };

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'concerning': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const getAlertColor = (type: string) => {
    switch(type) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'positive': return 'bg-green-50 border-green-200 text-green-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const filterPatients = (patients: any[]) => {
    let filtered = patients.filter((patient: any) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.primaryConcern.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch(activeFilter) {
      case 'urgent':
        return filtered.filter((p: any) => p.urgencyScore >= 7);
      case 'recent':
        return filtered.sort((a: any, b: any) => {
          const aHours = a.lastSession.includes('days') ? parseInt(a.lastSession) * 24 : 
                        a.lastSession.includes('week') ? 168 : 2;
          const bHours = b.lastSession.includes('days') ? parseInt(b.lastSession) * 24 : 
                        b.lastSession.includes('week') ? 168 : 2;
          return aHours - bHours;
        });
      case 'changes':
        return filtered.filter((p: any) => p.trend !== 'stable');
      default:
        return filtered.sort((a: any, b: any) => b.urgencyScore - a.urgencyScore);
    }
  };

  const filteredPatients = filterPatients(patients);

  const selectPatient = (patient: any) => {
    setSelectedPatient(patient);
    setShowDetailedProfile(false); // Show basic profile first
  };

  const openDetailedProfile = () => {
    setShowDetailedProfile(true);
  };

  const backToPatientProfile = () => {
    setShowDetailedProfile(false);
  };

  const closePatientProfile = () => {
    setSelectedPatient(null);
    setShowDetailedProfile(false);
  };

  const toggleAiCopilot = () => {
    setShowAiCopilot(!showAiCopilot);
  };

  const generateAiResponse = (query: string) => {
    const responses: any = {
      'low hrv': {
        type: 'analysis',
        title: 'Patients with Low HRV This Month',
        summary: [
          '• Found 2 patients with HRV below 30',
          '• Elena Rodriguez: HRV 18 (critical)',
          '• Marcus Johnson: HRV 28 (concerning)',
          '• Both show correlation with poor sleep quality'
        ],
        data: [
          { name: 'Elena', hrv: 18, sleep: 4.2 },
          { name: 'Marcus', hrv: 28, sleep: 5.8 },
          { name: 'Sarah', hrv: 42, sleep: 7.2 },
          { name: 'David', hrv: 38, sleep: 6.9 }
        ],
        actions: [
          { icon: Lightbulb, text: 'Suggest stress reduction techniques', action: () => {} },
          { icon: FileDown, text: 'Export HRV report', action: () => {} }
        ]
      },
      'mood trends': {
        type: 'analysis',
        title: 'Mood Trend Analysis',
        summary: [
          '• Overall mood improving by 12% this month',
          '• Sarah Chen shows strongest improvement (+18%)',
          '• Elena Rodriguez needs immediate attention (-35%)',
          '• Correlation found between mood and sleep quality'
        ],
        data: [
          { name: 'Week 1', avg: 6.2 },
          { name: 'Week 2', avg: 6.8 },
          { name: 'Week 3', avg: 7.1 },
          { name: 'Week 4', avg: 7.3 }
        ],
        actions: [
          { icon: Bell, text: 'Set mood alerts', action: () => {} },
          { icon: FileDown, text: 'Generate mood report', action: () => {} }
        ]
      },
      'session notes': {
        type: 'preparation',
        title: 'Session Notes Prepared',
        summary: [
          '• Generated notes for next 3 appointments',
          '• Key focus areas identified for each patient',
          '• Treatment plan adjustments suggested',
          '• Homework compliance tracked'
        ],
        actions: [
          { icon: FileText, text: 'Review session notes', action: () => {} },
          { icon: Send, text: 'Send to patients', action: () => {} }
        ]
      },
      'anomalies': {
        type: 'alert',
        title: 'Anomalies Detected',
        summary: [
          '• Elena Rodriguez: Sudden mood drop (35%)',
          '• Marcus Johnson: Sleep disruption pattern (4 days)',
          '• Unusual medication adherence gap detected',
          '• Pattern suggests environmental trigger'
        ],
        actions: [
          { icon: AlertTriangle, text: 'Create urgent alerts', action: () => {} },
          { icon: Bell, text: 'Schedule follow-ups', action: () => {} }
        ]
      }
    };

    // Simple keyword matching for demo
    const keywords = Object.keys(responses);
    const matchedKey = keywords.find(key => 
      query.toLowerCase().includes(key.replace(' ', '')) || 
      query.toLowerCase().includes(key)
    );

    return matchedKey ? responses[matchedKey] : {
      type: 'general',
      title: 'AI Analysis',
      summary: [
        '• I can help you analyze patient data',
        '• Try asking about "low HRV", "mood trends", "session notes", or "anomalies"',
        '• I can generate reports and highlight important patterns',
        '• Use natural language to explore your patient data'
      ],
      actions: [
        { icon: Lightbulb, text: 'See example queries', action: () => {} }
      ]
    };
  };

  const handleAiQuery = () => {
    if (!aiQuery.trim()) return;

    const userMessage = {
      type: 'user',
      text: aiQuery,
      timestamp: new Date().toLocaleTimeString()
    };

    const aiResponse = {
      type: 'ai',
      ...generateAiResponse(aiQuery),
      timestamp: new Date().toLocaleTimeString()
    };

    setAiConversation([...aiConversation, userMessage, aiResponse]);
    setAiQuery('');
  };

  const handleNavClick = (itemName: string) => {
    if (itemName === 'Settings') {
      setShowSettings(true);
    } else {
      setActiveNavItem(itemName);
    }
  };

  // const updateMetricOrder = (newOrder: string[]) => {
  //   setDashboardSettings({
  //     ...dashboardSettings,
  //     metricPriority: newOrder
  //   });
  // };

  const toggleSensitiveData = () => {
    setDashboardSettings({
      ...dashboardSettings,
      sensitiveDataVisible: !dashboardSettings.sensitiveDataVisible
    });
  };

  const updateAiAlertFrequency = (frequency: string) => {
    setDashboardSettings({
      ...dashboardSettings,
      aiAlertFrequency: frequency
    });
  };

  const resetSettings = () => {
    setDashboardSettings({
      metricPriority: ['mood', 'sleep', 'hrv'],
      sensitiveDataVisible: false,
      aiAlertFrequency: 'medium',
      showPatientPhotos: true,
      compactView: false
    });
  };

  const saveSettings = () => {
    // Here you would typically save to localStorage or backend
    console.log('Settings saved:', dashboardSettings);
    setShowSettings(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Navigation Sidebar */}
      <div className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between lg:justify-start space-x-3">
            <div className="flex items-center space-x-3">
              <Brain className="w-6 sm:w-8 h-6 sm:h-8 text-blue-600" />
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">BrainMod</h1>
            </div>
            <button 
              className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
              onClick={() => setShowAiCopilot(!showAiCopilot)}
            >
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <nav className="mt-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors ${
                  activeNavItem === item.name
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>
        
        {/* AI Copilot Button */}
        <div className="mt-auto p-4 border-t border-gray-200">
          <button
            onClick={toggleAiCopilot}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              showAiCopilot
                ? 'bg-purple-50 text-purple-700 border border-purple-200'
                : 'text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Bot className="w-5 h-5" />
            <span className="font-medium">AI Copilot</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Patient List Sidebar */}
        <div className="w-96 bg-white border-r border-gray-200 h-screen overflow-y-auto">
          {/* Header with Search and Filters */}
          <div className="p-4 border-b border-gray-100">
            <div className="relative mb-4">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e: any) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All' },
                { key: 'urgent', label: 'Urgent' },
                { key: 'recent', label: 'Recent' },
                { key: 'changes', label: 'Changes' }
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    activeFilter === filter.key
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* AI Alerts Panel */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 mb-3">
              <Bell className="w-4 h-4 text-orange-500" />
              <h3 className="font-medium text-gray-900">AI Alerts</h3>
            </div>
            <div className="space-y-2">
              {aiAlerts.slice(0, 2).map((alert) => (
                <div key={alert.id} className={`p-3 rounded-lg border text-xs ${getAlertColor(alert.type)}`}>
                  <div className="font-medium mb-1">{alert.patientName}</div>
                  <div className="mb-1">{alert.message}</div>
                  <div className="text-xs opacity-70">{alert.timestamp}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Patient List */}
          <div className="p-1 sm:p-2">
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                onClick={() => selectPatient(patient)}
                className={`p-3 sm:p-4 rounded-lg cursor-pointer transition-colors mb-2 ${
                  selectedPatient?.id === patient.id
                    ? 'bg-blue-50 border-2 border-blue-200'
                    : 'hover:bg-gray-50 border-2 border-transparent'
                }`}
              >
                {/* Patient Header */}
                <div className="flex items-start space-x-2 sm:space-x-3 mb-2 sm:mb-3">
                  <img 
                    src={patient.photo} 
                    alt={patient.name}
                    className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-gray-900 truncate text-sm sm:text-base">{patient.name}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full border flex-shrink-0 ${getRiskColor(patient.riskLevel)}`}>
                        {patient.riskLevel}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getTrendIcon(patient.trend)}
                      <span className="text-sm text-gray-600">{patient.primaryConcern}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Metrics */}
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="text-center">
                    <div className={`font-semibold ${getMetricColor(patient.moodTrend, 'mood')}`}>
                      {patient.moodTrend}%
                    </div>
                    <div className="text-gray-500">Mood</div>
                  </div>
                  <div className="text-center">
                    <div className={`font-semibold ${getMetricColor(patient.sleepHours, 'sleep')}`}>
                      {patient.sleepHours}h
                    </div>
                    <div className="text-gray-500">Sleep</div>
                  </div>
                  <div className="text-center">
                    <div className={`font-semibold ${getMetricColor(patient.hrv, 'hrv')}`}>
                      {patient.hrv}
                    </div>
                    <div className="text-gray-500">HRV</div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mt-2">
                  Last seen: {patient.lastSession}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-3 sm:p-6">
          {selectedPatient ? (
            <div className="max-w-4xl">
              {/* Patient Header */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-4 sm:mb-6">
                <div className="flex items-start space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                  <img 
                    src={selectedPatient.photo} 
                    alt={selectedPatient.name}
                    className="w-12 sm:w-16 h-12 sm:h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1 mb-2 sm:mb-0">
                        <h2 className="text-lg sm:text-2xl font-semibold text-gray-900 truncate">{selectedPatient.name}</h2>
                        <p className="text-sm sm:text-base text-gray-600">Age {selectedPatient.age} • {selectedPatient.primaryConcern}</p>
                      </div>
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium border flex-shrink-0 ${getRiskColor(selectedPatient.riskLevel)}`}>
                        {selectedPatient.riskLevel.toUpperCase()} RISK
                      </span>
                    </div>
                  </div>
                </div>

                {/* AI Insight */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                  <div className="flex items-start space-x-2 sm:space-x-3">
                    <Brain className="w-4 sm:w-5 h-4 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-blue-900 mb-1 text-sm sm:text-base">AI Insight</h4>
                      <p className="text-blue-800 text-xs sm:text-sm">{selectedPatient.aiInsight}</p>
                    </div>
                  </div>
                </div>

                {/* Enhanced Quick Stats */}
                <div className="grid grid-cols-5 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">{selectedPatient.sessions}</div>
                    <div className="text-sm text-gray-600">Sessions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">{selectedPatient.adherence}%</div>
                    <div className="text-sm text-gray-600">Adherence</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-semibold ${getMetricColor(selectedPatient.moodTrend, 'mood')}`}>
                      {selectedPatient.moodTrend}%
                    </div>
                    <div className="text-sm text-gray-600">Mood Trend</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-semibold ${getMetricColor(selectedPatient.sleepHours, 'sleep')}`}>
                      {selectedPatient.sleepHours}h
                    </div>
                    <div className="text-sm text-gray-600">Avg Sleep</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-semibold ${getMetricColor(selectedPatient.hrv, 'hrv')}`}>
                      {selectedPatient.hrv}
                    </div>
                    <div className="text-sm text-gray-600">HRV Score</div>
                  </div>
                </div>
              </div>

              {/* Action Cards */}
              <div className="grid grid-cols-2 gap-6">
                {/* Treatment Plan */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Heart className="w-5 h-5 text-red-500" />
                    <h3 className="text-lg font-medium text-gray-900">Treatment Progress</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Mood Stability</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Coping Skills</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full w-2/3"></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Goal Achievement</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full w-1/2"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Risk Assessment */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Shield className="w-5 h-5 text-orange-500" />
                    <h3 className="text-lg font-medium text-gray-900">Risk Factors</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Social support system strong</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Sleep patterns irregular</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Medication compliance good</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-6 flex space-x-3">
                <button 
                  onClick={openDetailedProfile}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  View Full Profile
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Start Session Notes
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Full History
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Update Treatment Plan
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">Select a Patient</h3>
                <p className="text-gray-600">Choose a patient from the sidebar to view their insights and treatment progress.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Copilot Sidebar */}
      {showAiCopilot && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white border-l border-gray-200 shadow-lg z-40 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Bot className="w-6 h-6 text-purple-600" />
              <h2 className="text-lg font-semibold text-gray-900">AI Copilot</h2>
            </div>
            <button
              onClick={toggleAiCopilot}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setAiQuery('Show patients with low HRV this month')}
                className="p-3 text-left text-xs bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-colors"
              >
                <Lightbulb className="w-4 h-4 text-purple-600 mb-1" />
                <div className="font-medium text-purple-900">Analyze HRV</div>
              </button>
              <button
                onClick={() => setAiQuery('Prepare session notes for today')}
                className="p-3 text-left text-xs bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
              >
                <FileText className="w-4 h-4 text-blue-600 mb-1" />
                <div className="font-medium text-blue-900">Session Notes</div>
              </button>
              <button
                onClick={() => setAiQuery('Highlight anomalies in patient data')}
                className="p-3 text-left text-xs bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200 transition-colors"
              >
                <AlertTriangle className="w-4 h-4 text-orange-600 mb-1" />
                <div className="font-medium text-orange-900">Find Anomalies</div>
              </button>
              <button
                onClick={() => setAiQuery('Export reports for this week')}
                className="p-3 text-left text-xs bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors"
              >
                <FileDown className="w-4 h-4 text-green-600 mb-1" />
                <div className="font-medium text-green-900">Export Reports</div>
              </button>
            </div>
          </div>

          {/* Conversation */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {aiConversation.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <Bot className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm">Ask me anything about your patients!</p>
                <p className="text-xs mt-1">Try: "Show patients with low HRV this month"</p>
              </div>
            ) : (
              aiConversation.map((message, index) => (
                <div key={index} className={`${message.type === 'user' ? 'ml-8' : 'mr-8'}`}>
                  {message.type === 'user' ? (
                    <div className="bg-blue-500 text-white p-3 rounded-lg rounded-br-sm">
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-75 mt-1">{message.timestamp}</p>
                    </div>
                  ) : (
                    <div className="bg-gray-100 p-4 rounded-lg rounded-bl-sm">
                      <div className="flex items-center space-x-2 mb-2">
                        <Bot className="w-4 h-4 text-purple-600" />
                        <h4 className="font-medium text-gray-900 text-sm">{message.title}</h4>
                      </div>
                      
                      {message.summary && (
                        <div className="mb-3">
                          {message.summary.map((point: string, i: number) => (
                            <p key={i} className="text-xs text-gray-700 mb-1">{point}</p>
                          ))}
                        </div>
                      )}

                      {message.data && (
                        <div className="mb-3">
                          <div className="h-24">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={message.data}>
                                <Bar dataKey={message.type === 'analysis' && message.title.includes('HRV') ? 'hrv' : 'avg'} fill="#8B5CF6" />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )}

                      {message.actions && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {message.actions.map((action: any, i: number) => (
                            <button
                              key={i}
                              onClick={action.action}
                              className="flex items-center space-x-1 px-2 py-1 text-xs bg-white hover:bg-gray-50 border border-gray-200 rounded transition-colors"
                            >
                              <action.icon className="w-3 h-3" />
                              <span>{action.text}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      
                      <p className="text-xs text-gray-500 mt-2">{message.timestamp}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAiQuery()}
                placeholder="Ask about your patients..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleAiQuery}
                disabled={!aiQuery.trim()}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Patient Profile Modal */}
      {showDetailedProfile && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex">
          {/* Backdrop */}
          <div className="flex-1" onClick={backToPatientProfile}></div>
          
          {/* Profile Panel */}
          <div className="w-2/3 bg-white h-full overflow-y-auto">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={backToPatientProfile}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Back to patient profile"
                  >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <img 
                    src={selectedPatient.photo} 
                    alt={selectedPatient.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h1 className="text-xl font-semibold text-gray-900">{selectedPatient.name} - Detailed Profile</h1>
                    <p className="text-gray-600 text-sm">Session #{selectedPatient.sessions} • {selectedPatient.primaryConcern}</p>
                  </div>
                </div>
                <button 
                  onClick={closePatientProfile}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Close patient view"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
                <div className="text-right text-sm text-gray-600">
                  <div>Next: {selectedPatient.nextAppointment}</div>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* AI Session Prep Note */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Brain className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h2 className="text-lg font-medium text-blue-900 mb-2">AI Session Prep Summary</h2>
                    <p className="text-blue-800 text-sm leading-relaxed">
                      {selectedPatient.name} shows significant improvement since your last session. Anxiety scores have increased by 18% to an average of 7.5/10, with particularly strong progress in sleep quality (up 22%). Consistently completing mindfulness homework (85% adherence) and anxiety journaling (100% completion). Notable trend: HRV scores have improved steadily, indicating better stress resilience. However, progressive muscle relaxation practice has dropped to 71% - consider addressing potential barriers. Social engagement remains challenging at 57% completion. <strong>Focus areas:</strong> Celebrate meditation success, troubleshoot bedtime routine obstacles, and explore social anxiety interventions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      <h3 className="text-sm font-medium text-gray-900">Mood Score</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">7.9/10</div>
                      <div className="text-xs flex items-center text-green-600">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        18%
                      </div>
                    </div>
                  </div>
                  <div className="h-20 mb-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={[
                        { date: '3/9', value: 7.4 },
                        { date: '3/11', value: 7.8 },
                        { date: '3/13', value: 7.5 },
                        { date: '3/15', value: 7.9 }
                      ]}>
                        <Line type="monotone" dataKey="value" stroke="#EF4444" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <button className="w-full flex items-center justify-center space-x-1 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded transition-colors">
                    <span>View More</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Moon className="w-4 h-4 text-purple-500" />
                      <h3 className="text-sm font-medium text-gray-900">Sleep Quality</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">7.9h</div>
                      <div className="text-xs flex items-center text-green-600">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        22%
                      </div>
                    </div>
                  </div>
                  <div className="h-20 mb-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { date: '3/9', hours: 7.5 },
                        { date: '3/11', hours: 8.2 },
                        { date: '3/13', hours: 7.6 },
                        { date: '3/15', hours: 7.9 }
                      ]}>
                        <Bar dataKey="hours" fill="#8B5CF6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <button className="w-full flex items-center justify-center space-x-1 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded transition-colors">
                    <span>View More</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Schedule Next Session
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Add Notes
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Update Treatment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl h-full sm:h-5/6 flex flex-col lg:flex-row">
            {/* Settings Panel */}
            <div className="w-full lg:w-1/2 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-gray-200 overflow-y-auto">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Dashboard Settings</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Metric Priority */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4">Metric Display Priority</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">Drag to reorder which metrics appear first in patient cards</p>
                <div className="space-y-2">
                  {dashboardSettings.metricPriority.map((metric, index) => (
                    <div key={metric} className="flex items-center p-2 sm:p-3 bg-gray-50 rounded-lg border">
                      <div className="flex-1 flex items-center space-x-2 sm:space-x-3">
                        <div className="w-2 h-6 sm:h-8 bg-gray-300 rounded cursor-move"></div>
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          {metric === 'mood' && <Heart className="w-4 sm:w-5 h-4 sm:h-5 text-red-500" />}
                          {metric === 'sleep' && <Moon className="w-4 sm:w-5 h-4 sm:h-5 text-purple-500" />}
                          {metric === 'hrv' && <Activity className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" />}
                          <span className="font-medium capitalize text-sm sm:text-base">{metric}</span>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm text-gray-500">#{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sensitive Data */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4">Sensitive Data Visibility</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 sm:p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                      {dashboardSettings.sensitiveDataVisible ? (
                        <Eye className="w-4 sm:w-5 h-4 sm:h-5 text-orange-600 flex-shrink-0" />
                      ) : (
                        <EyeOff className="w-4 sm:w-5 h-4 sm:h-5 text-orange-600 flex-shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-orange-900 text-sm sm:text-base">Suicidal Ideation Logs</div>
                        <div className="text-xs sm:text-sm text-orange-700">Show detailed mental health crisis indicators</div>
                      </div>
                    </div>
                    <button
                      onClick={toggleSensitiveData}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        dashboardSettings.sensitiveDataVisible ? 'bg-orange-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                        dashboardSettings.sensitiveDataVisible ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Alert Frequency */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4">AI Alert Frequency</h3>
                <div className="space-y-2">
                  {['low', 'medium', 'high', 'critical-only'].map((frequency) => (
                    <button
                      key={frequency}
                      onClick={() => updateAiAlertFrequency(frequency)}
                      className={`w-full text-left p-2 sm:p-3 rounded-lg border transition-colors ${
                        dashboardSettings.aiAlertFrequency === frequency
                          ? 'bg-blue-50 border-blue-200 text-blue-900'
                          : 'bg-white border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium capitalize text-sm sm:text-base">{frequency.replace('-', ' ')}</div>
                          <div className="text-xs sm:text-sm text-gray-600">
                            {frequency === 'low' && 'Weekly summaries and major changes only'}
                            {frequency === 'medium' && 'Important alerts and pattern changes'}
                            {frequency === 'high' && 'All insights and minor pattern shifts'}
                            {frequency === 'critical-only' && 'Emergency situations and urgent care needs'}
                          </div>
                        </div>
                        {dashboardSettings.aiAlertFrequency === frequency && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Settings */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4">Display Options</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0 mr-3">
                      <div className="font-medium text-sm sm:text-base">Show Patient Photos</div>
                      <div className="text-xs sm:text-sm text-gray-600">Display patient profile pictures in lists</div>
                    </div>
                    <button
                      onClick={() => setDashboardSettings({...dashboardSettings, showPatientPhotos: !dashboardSettings.showPatientPhotos})}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        dashboardSettings.showPatientPhotos ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                        dashboardSettings.showPatientPhotos ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0 mr-3">
                      <div className="font-medium text-sm sm:text-base">Compact View</div>
                      <div className="text-xs sm:text-sm text-gray-600">Reduce spacing and show more patients per screen</div>
                    </div>
                    <button
                      onClick={() => setDashboardSettings({...dashboardSettings, compactView: !dashboardSettings.compactView})}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        dashboardSettings.compactView ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                        dashboardSettings.compactView ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={resetSettings}
                  className="flex items-center justify-center space-x-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset to Default</span>
                </button>
                <button
                  onClick={saveSettings}
                  className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm sm:text-base"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Settings</span>
                </button>
              </div>
            </div>

            {/* Live Preview Panel */}
            <div className="w-full lg:w-1/2 p-4 sm:p-6 bg-gray-50 max-h-96 lg:max-h-none overflow-y-auto">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Live Preview</h3>
              <div className="space-y-3 sm:space-y-4">
                {/* Preview Patient Card */}
                <div className="bg-white rounded-lg p-3 sm:p-4 border border-gray-200">
                  <div className="flex items-start space-x-2 sm:space-x-3 mb-2 sm:mb-3">
                    {dashboardSettings.showPatientPhotos && (
                      <img 
                        src="https://images.unsplash.com/photo-1494790108755-2616c669e9e8?w=48&h=48&fit=crop&crop=face"
                        alt="Preview"
                        className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">Sample Patient</h4>
                        <span className="px-2 py-1 text-xs rounded-full border bg-green-100 text-green-800 border-green-200 flex-shrink-0">
                          low
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <TrendingUp className="w-3 sm:w-4 h-3 sm:h-4 text-green-600 flex-shrink-0" />
                        <span className="text-xs sm:text-sm text-gray-600">Anxiety</span>
                      </div>
                    </div>
                  </div>

                  {/* Preview Metrics in Custom Order */}
                  <div className={`grid grid-cols-3 gap-2 sm:gap-3 text-xs ${dashboardSettings.compactView ? 'py-1 sm:py-2' : 'py-2 sm:py-3'}`}>
                    {dashboardSettings.metricPriority.map((metric) => (
                      <div key={metric} className="text-center">
                        {metric === 'mood' && (
                          <>
                            <div className="font-semibold text-green-600 text-xs sm:text-sm">75%</div>
                            <div className="text-gray-500 text-xs">Mood</div>
                          </>
                        )}
                        {metric === 'sleep' && (
                          <>
                            <div className="font-semibold text-green-600 text-xs sm:text-sm">7.2h</div>
                            <div className="text-gray-500 text-xs">Sleep</div>
                          </>
                        )}
                        {metric === 'hrv' && (
                          <>
                            <div className="font-semibold text-green-600 text-xs sm:text-sm">42</div>
                            <div className="text-gray-500 text-xs">HRV</div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Sensitive Data Preview */}
                  {dashboardSettings.sensitiveDataVisible && (
                    <div className="mt-2 sm:mt-3 p-2 bg-orange-50 border border-orange-200 rounded text-xs">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-3 h-3 text-orange-600 flex-shrink-0" />
                        <span className="text-orange-800 font-medium">Crisis Risk: Low</span>
                      </div>
                    </div>
                  )}

                  <div className="text-xs text-gray-500 mt-2">
                    Last seen: 2 days ago
                  </div>
                </div>

                {/* AI Alert Preview */}
                <div className="bg-white rounded-lg p-3 sm:p-4 border border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">AI Alert Frequency: {dashboardSettings.aiAlertFrequency}</h4>
                  <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                    {dashboardSettings.aiAlertFrequency === 'low' && (
                      <div className="text-gray-600">• Weekly summary emails<br/>• Major pattern changes only</div>
                    )}
                    {dashboardSettings.aiAlertFrequency === 'medium' && (
                      <div className="text-gray-600">• Important alerts<br/>• Pattern changes<br/>• Bi-weekly insights</div>
                    )}
                    {dashboardSettings.aiAlertFrequency === 'high' && (
                      <div className="text-gray-600">• All insights<br/>• Minor pattern shifts<br/>• Daily summaries</div>
                    )}
                    {dashboardSettings.aiAlertFrequency === 'critical-only' && (
                      <div className="text-red-600">• Emergency situations only<br/>• Urgent care needs<br/>• Crisis interventions</div>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-center space-x-2 mb-1 sm:mb-2">
                    <Lightbulb className="w-3 sm:w-4 h-3 sm:h-4 text-blue-600 flex-shrink-0" />
                    <span className="font-medium text-blue-900 text-xs sm:text-sm">Preview Note</span>
                  </div>
                  <p className="text-xs text-blue-800">
                    Changes will be applied immediately to your dashboard. Settings are saved locally and persist across sessions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;