import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Brain, Calendar, FileText, ArrowLeft, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';

const Results = ({ scan, onBack, onViewHistory }) => {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleRotate = () => setRotation(prev => prev + 90);

  // Check if the prediction is anything other than 'NOTUMOR'
  const isTumorDetected = scan.prediction !== 'NOTUMOR';
  const confidencePercentage = Math.round(scan.confidence * 100);

  if (isAnalyzing) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-block p-6 bg-primary-100 rounded-full mb-6"
          >
            <Brain className="h-12 w-12 text-primary-500" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-secondary-500 mb-4">
            Finalizing AI Analysis...
          </h2>
          <p className="text-neutral-500 mb-8">
            Our advanced neural network is interpreting the scan results.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-secondary-500">Analysis Results</h1>
          <p className="text-neutral-500">AI-powered brain tumor detection analysis</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Result */}
        <div className="lg:col-span-2 space-y-6">
          {/* Primary Result Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${
              isTumorDetected ? 'border-medical-error' : 'border-medical-success'
            } hover:shadow-xl transition-shadow`}
          >
            <div className="flex items-center space-x-4 mb-4">
              {isTumorDetected ? (
                <motion.div 
                  className="p-3 bg-red-100 rounded-full"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(214, 40, 40, 0.4)",
                      "0 0 0 10px rgba(214, 40, 40, 0)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <AlertTriangle className="h-6 w-6 text-medical-error" />
                </motion.div>
              ) : (
                <motion.div 
                  className="p-3 bg-green-100 rounded-full"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(46, 204, 113, 0.4)",
                      "0 0 0 10px rgba(46, 204, 113, 0)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle className="h-6 w-6 text-medical-success" />
                </motion.div>
              )}
              
              <div>
                <h2 className="text-2xl font-bold text-secondary-500">
                  {scan.prediction}
                </h2>
                <p className="text-neutral-500">
                  Confidence: {confidencePercentage}%
                </p>
              </div>
            </div>

            {/* Confidence Bar */}
            <div className="mb-4">
              <div className="w-full bg-neutral-100 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidencePercentage}%` }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  className={`h-3 rounded-full ${
                    isTumorDetected ? 'bg-medical-error' : 'bg-medical-success'
                  }`}
                />
              </div>
            </div>

            {/* Interpretation */}
            <div className={`p-4 rounded-lg ${
              isTumorDetected ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
            }`}>
              <h4 className="font-semibold text-secondary-500 mb-2">Clinical Interpretation</h4>
              <p className={`text-sm ${
                isTumorDetected ? 'text-red-700' : 'text-green-700'
              }`}>
                {isTumorDetected 
                  ? `The AI analysis has detected potential abnormal tissue consistent with a ${scan.prediction}. Please consult with a radiologist for professional diagnosis.`
                  : 'The AI analysis shows no significant abnormalities detected in this brain MRI scan. Continue regular monitoring as recommended by your healthcare provider.'
                }
              </p>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Scan Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-secondary-500 mb-4">Current Scan</h3>
            
            <img
              src={scan.imageUrl}
              alt="MRI Scan"
              className="w-full h-48 object-contain bg-neutral-50 rounded-lg border mb-4"
              style={{
                transform: `scale(${zoom}) rotate(${rotation}deg)`,
                transition: 'transform 0.3s ease-in-out'
              }}
            />
            <div className="text-sm space-y-2">
              <p><span className="text-neutral-600">File:</span> {scan.filename}</p>
              <p><span className="text-neutral-600">Size:</span> {scan.metadata.size}</p>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-secondary-500 mb-4">Recommended Actions</h3>
            <div className="space-y-3">
              {isTumorDetected ? (
                <>
                  <div className="p-3 bg-red-50 rounded-lg">
                    <p className="text-sm text-red-700 font-medium">Urgent: Consult Specialist</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-yellow-700">Schedule follow-up imaging</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-700 font-medium">Continue routine monitoring</p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Results;
