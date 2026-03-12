import React, { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import UploadPanel from './components/UploadPanel';
import Dashboard from './components/Dashboard';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

function App() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (file) => {
    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      // 1. Upload log file
      await axios.post(`${API_URL}/upload-log`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      // 2. Perform analysis
      await axios.post(`${API_URL}/analyze-log`);

      // 3. Fetch report
      const response = await axios.get(`${API_URL}/incident-report`);
      setReport(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const resetDashboard = () => {
    setReport(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Header onReset={resetDashboard} />
      
      <main className="container mx-auto px-4 py-8">
        {!report && !loading && (
          <UploadPanel onUpload={handleUpload} error={error} />
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center mt-32 space-y-6">
            <div className="w-16 h-16 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin"></div>
            <h2 className="text-xl font-medium text-slate-300 animate-pulse">Analyzing Production Logs...</h2>
            <p className="text-slate-500">Detecting errors, building timelines, and running root cause analysis.</p>
          </div>
        )}

        {report && !loading && (
          <Dashboard report={report} />
        )}
      </main>
    </div>
  );
}

export default App;
