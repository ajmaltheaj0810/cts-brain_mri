import React, { useState, useCallback } from 'react';
import { Upload, FileImage, AlertCircle, CheckCircle, Loader, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadPage = ({ onUploadComplete }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    setError('');
    
    // Validate file type
    if (!selectedFile.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setFile(selectedFile);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError('');
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('file', file);

    // Animate progress bar during upload
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => Math.min(prev + 10, 90));
    }, 200);

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        throw new Error('Server error');
      }

      const result = await response.json();

      // Construct the result object for the parent component
      const finalResult = {
        id: Math.random().toString(36).substr(2, 9),
        filename: file.name,
        fileSize: file.size,
        uploadDate: new Date().toISOString(),
        imageUrl: preview,
        prediction: result.prediction,
        confidence: result.confidence,
        processed: true,
        metadata: {
          dimensions: 'N/A', // This would require more complex client-side image processing
          format: file.type,
          size: `${(file.size / 1024).toFixed(1)} KB`
        }
      };

      onUploadComplete(finalResult);

    } catch (err) {
      clearInterval(progressInterval);
      setError('Upload failed. Please ensure the backend server is running and try again.');
    } finally {
      setUploading(false);
      // We don't reset progress to 0 immediately to allow the user to see it's complete
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-500 mb-2">
          Upload MRI Scan
        </h1>
        <p className="text-neutral-500">
          Upload your brain MRI scan for AI-powered tumor detection analysis
        </p>
      </div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <motion.div
          className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 ${
            dragActive
              ? 'border-primary-500 bg-primary-50'
              : file
              ? 'border-medical-success bg-green-50'
              : 'border-neutral-200 hover:border-primary-300'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          whileHover={{ scale: 1.01 }}
          animate={dragActive ? { scale: 1.02 } : { scale: 1 }}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <div className="text-center">
            {file ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <CheckCircle className="h-12 w-12 text-medical-success mx-auto mb-4" />
              </motion.div>
            ) : (
              <motion.div
                animate={{ 
                  y: dragActive ? [0, -10, 0] : [0, -5, 0],
                  scale: dragActive ? 1.1 : 1
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Upload className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
              </motion.div>
            )}
            
            <h3 className="text-lg font-semibold text-secondary-500 mb-2">
              {file ? 'File Selected' : 'Drop your MRI scan here'}
            </h3>
            
            <p className="text-neutral-500 mb-4">
              {file ? file.name : 'or click to browse your files'}
            </p>
            
            <div className="text-sm text-neutral-400">
              <p>Supported formats: JPEG, PNG, DICOM</p>
              <p>Maximum file size: 10MB</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Upload Progress */}
      {uploading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-4 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader className="h-6 w-6 text-primary-500" />
            </motion.div>
            <div className="flex-1">
              <h3 className="font-semibold text-secondary-500">Processing MRI Scan</h3>
              <p className="text-sm text-neutral-500">AI analysis in progress...</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-primary-500">{Math.round(uploadProgress)}%</p>
            </div>
          </div>
          
          <div className="w-full bg-neutral-100 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${uploadProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Zap className="h-5 w-5 text-blue-500 mx-auto mb-1" />
              <p className="text-xs text-blue-600">Preprocessing</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Loader className="h-5 w-5 text-purple-500 mx-auto mb-1" />
              </motion.div>
              <p className="text-xs text-purple-600">AI Analysis</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500 mx-auto mb-1" />
              <p className="text-xs text-green-600">Results</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, x: [0, -5, 5, 0] }}
          className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2"
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: 2 }}
          >
            <AlertCircle className="h-5 w-5 text-medical-error" />
          </motion.div>
          <span className="text-medical-error">{error}</span>
        </motion.div>
      )}

      {/* Preview */}
      {preview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mb-6 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-secondary-500 mb-4 flex items-center">
            <FileImage className="h-5 w-5 mr-2" />
            Preview
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <motion.img
                src={preview}
                alt="MRI Preview"
                className="w-full h-64 object-contain bg-neutral-50 rounded-lg border hover:border-primary-300 transition-colors"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div>
                <label className="text-sm font-medium text-neutral-600">Filename</label>
                <p className="text-secondary-500 font-mono text-sm">{file?.name}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-600">File Size</label>
                <p className="text-secondary-500">{(file?.size / 1024).toFixed(1)} KB</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-600">Type</label>
                <p className="text-secondary-500">{file?.type}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Upload Button */}
      {file && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <motion.button
            onClick={handleUpload}
            disabled={uploading}
            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
              uploading
                ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                : 'bg-primary-500 text-white shadow-lg relative overflow-hidden group'
            }`}
            whileHover={!uploading ? { 
              scale: 1.05,
              y: -2,
              boxShadow: "0 20px 25px -5px rgba(0, 119, 182, 0.3)"
            } : {}}
            whileTap={!uploading ? { scale: 0.98 } : {}}
          >
            {uploading ? (
              <div className="flex items-center space-x-2">
                <motion.div 
                  className="rounded-full h-4 w-4 border-2 border-white border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <span>Analyzing MRI...</span>
              </div>
            ) : (
              <>
                <span className="relative z-10">Start AI Analysis</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </>
            )}
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default UploadPage;