import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Calendar, Activity, Zap, Users, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockApi } from '../utils/mockApi';

const Dashboard = () => {
  const [scans, setScans] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [realTimeData, setRealTimeData] = useState({
    activeUsers: 0,
    processingQueue: 0,
    systemLoad: 0
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const scanData = await mockApi.getScans();
        const analyticsData = mockApi.getAnalytics();
        
        setScans(scanData);
        setAnalytics(analyticsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData({
        activeUsers: Math.floor(Math.random() * 50) + 10,
        processingQueue: Math.floor(Math.random() * 5),
        systemLoad: Math.floor(Math.random() * 30) + 40
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-neutral-200 rounded w-1/3"></div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-neutral-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Enhanced monthly data with more metrics
  const monthlyData = scans.reduce((acc, scan) => {
    const month = new Date(scan.uploadDate).toLocaleDateString('en', { month: 'short' });
    const existing = acc.find(item => item.month === month);
    
    if (existing) {
      existing.total += 1;
      if (scan.prediction === 'Tumor') existing.tumor += 1;
      else existing.normal += 1;
    } else {
      acc.push({
        month,
        total: 1,
        tumor: scan.prediction === 'Tumor' ? 1 : 0,
        normal: scan.prediction === 'Normal' ? 1 : 0,
      });
    }
    
    return acc;
  }, []);

  // Add processing time data
  const performanceData = monthlyData.map(item => ({
    ...item,
    avgProcessingTime: Math.random() * 2 + 1.5, // 1.5-3.5 seconds
    accuracy: 95 + Math.random() * 3 // 95-98%
  }));

  const pieData = [
    { name: 'Normal', value: analytics?.normalScans || 0, color: '#2ECC71' },
    { name: 'Tumor', value: analytics?.tumorDetected || 0, color: '#D62828' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
        <h1 className="text-3xl font-bold text-secondary-500 mb-2">Dashboard</h1>
        <p className="text-neutral-500">Overview of your MRI scan analysis history</p>
        </div>
        
        <motion.button
          onClick={handleRefresh}
          className="flex items-center space-x-2 px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={refreshing ? { rotate: 360 } : {}}
            transition={{ duration: 1, repeat: refreshing ? Infinity : 0, ease: "linear" }}
          >
            <RefreshCw className="h-4 w-4" />
          </motion.div>
          <span>Refresh</span>
        </motion.button>
      </div>

      {/* Real-time Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl p-4 mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <motion.div
                className="w-2 h-2 bg-green-400 rounded-full"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm">System Online</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="text-sm">
                <motion.span
                  key={realTimeData.activeUsers}
                  initial={{ scale: 1.2, color: "#ADE8F4" }}
                  animate={{ scale: 1, color: "#FFFFFF" }}
                  transition={{ duration: 0.3 }}
                >
                  {realTimeData.activeUsers}
                </motion.span> Active Users
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4" />
              <span className="text-sm">
                <motion.span
                  key={realTimeData.processingQueue}
                  initial={{ scale: 1.2, color: "#ADE8F4" }}
                  animate={{ scale: 1, color: "#FFFFFF" }}
                  transition={{ duration: 0.3 }}
                >
                  {realTimeData.processingQueue}
                </motion.span> In Queue
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm">System Load: {realTimeData.systemLoad}%</span>
            <div className="w-16 bg-white/20 rounded-full h-2">
              <motion.div
                className="h-2 bg-accent-200 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${realTimeData.systemLoad}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={cardVariants}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group cursor-pointer"
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Total Scans</p>
              <motion.p 
                className="text-2xl font-bold text-secondary-500"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                {analytics?.totalScans || 0}
              </motion.p>
            </div>
            <motion.div 
              className="p-3 bg-primary-100 rounded-full group-hover:bg-primary-200 transition-colors"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Brain className="h-6 w-6 text-primary-500" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group cursor-pointer"
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Normal Scans</p>
              <motion.p 
                className="text-2xl font-bold text-medical-success"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
              >
                {analytics?.normalScans || 0}
              </motion.p>
            </div>
            <motion.div 
              className="p-3 bg-green-100 rounded-full group-hover:bg-green-200 transition-colors"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <CheckCircle className="h-6 w-6 text-medical-success" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group cursor-pointer"
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Abnormal Scans</p>
              <motion.p 
                className="text-2xl font-bold text-medical-error"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring" }}
              >
                {analytics?.tumorDetected || 0}
              </motion.p>
            </div>
            <motion.div 
              className="p-3 bg-red-100 rounded-full group-hover:bg-red-200 transition-colors"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <AlertTriangle className="h-6 w-6 text-medical-error" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group cursor-pointer"
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Model Accuracy</p>
              <motion.p 
                className="text-2xl font-bold text-primary-500"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
              >
                96.8%
              </motion.p>
            </div>
            <motion.div 
              className="p-3 bg-accent-100 rounded-full group-hover:bg-accent-200 transition-colors"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <TrendingUp className="h-6 w-6 text-primary-500" />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Monthly Trends */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-500">Monthly Analysis Trends</h3>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Activity className="h-5 w-5 text-primary-500" />
            </motion.div>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="month" stroke="#4A5568" />
              <YAxis stroke="#4A5568" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                }}
                animationDuration={300}
              />
              <Bar 
                dataKey="normal" 
                stackId="a" 
                fill="#2ECC71" 
                name="Normal"
                radius={[0, 0, 4, 4]}
              />
              <Bar 
                dataKey="tumor" 
                stackId="a" 
                fill="#D62828" 
                name="Tumor"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
        >
          <h3 className="text-lg font-semibold text-secondary-500 mb-4">Result Distribution</h3>
          
          <ResponsiveContainer width="100%" height={200}>
            <PieChart margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="value"
                animationBegin={0}
                animationDuration={1000}
              >
                {pieData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color}
                  />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            {pieData.map((item, index) => (
              <motion.div 
                key={index} 
                className="flex items-center justify-between p-2 rounded-lg hover:bg-neutral-50 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-2">
                  <motion.div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                  <span className="text-sm text-neutral-600">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-secondary-500">{item.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: "spring" }}
        className="bg-white rounded-xl shadow-lg p-6 mb-8 hover:shadow-xl transition-shadow"
      >
        <h3 className="text-lg font-semibold text-secondary-500 mb-4 flex items-center">
          <Zap className="h-5 w-5 mr-2 text-yellow-500" />
          Performance Metrics
        </h3>
        
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={performanceData}>
            <defs>
              <linearGradient id="colorProcessing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0077B6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0077B6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2ECC71" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#2ECC71" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis dataKey="month" stroke="#4A5568" />
            <YAxis stroke="#4A5568" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="avgProcessingTime" 
              stroke="#0077B6" 
              fillOpacity={1} 
              fill="url(#colorProcessing)"
              name="Avg Processing Time (s)"
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="accuracy" 
              stroke="#2ECC71" 
              fillOpacity={1} 
              fill="url(#colorAccuracy)"
              name="Accuracy (%)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Scans */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, type: "spring" }}
        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-secondary-500 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Recent Scans
          </h3>
          <motion.button 
            className="text-primary-600 hover:text-primary-700 font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All
          </motion.button>
        </div>

        {scans.length === 0 ? (
          <div className="text-center py-8">
            <Brain className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
            <p className="text-neutral-500">No scans uploaded yet</p>
            <p className="text-sm text-neutral-400">Upload your first MRI scan to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {scans.slice(0, 5).map((scan, index) => (
              <motion.div
                key={scan.id}
                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ 
                  delay: 0.8 + index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="flex items-center space-x-4 p-4 border border-neutral-100 rounded-lg hover:bg-neutral-50 transition-all cursor-pointer group"
                whileHover={{ 
                  scale: 1.02,
                  x: 5,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                }}
              >
                <motion.img
                  src={scan.imageUrl}
                  alt="MRI Preview"
                  className="w-16 h-16 object-cover rounded-lg border group-hover:border-primary-300 transition-colors"
                  whileHover={{ scale: 1.1 }}
                />
                
                <div className="flex-1">
                  <h4 className="font-semibold text-secondary-500">{scan.filename}</h4>
                  <p className="text-sm text-neutral-500">
                    {new Date(scan.uploadDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="text-right">
                  <motion.div 
                    className={`flex items-center space-x-1 ${
                    scan.prediction === 'Tumor' ? 'text-medical-error' : 'text-medical-success'
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    {scan.prediction === 'Tumor' ? (
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <AlertTriangle className="h-4 w-4" />
                      </motion.div>
                    ) : (
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </motion.div>
                    )}
                    <span className="font-semibold">{scan.prediction}</span>
                  </motion.div>
                  <p className="text-sm text-neutral-500">
                    {Math.round(scan.confidence * 100)}% confidence
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;