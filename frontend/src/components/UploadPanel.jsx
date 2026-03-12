import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, AlertTriangle } from 'lucide-react';

export default function UploadPanel({ onUpload, error }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = () => {
    setIsDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center pt-24 pb-12 w-full max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent mb-4">
          Pinpoint Production Issues in Seconds
        </h2>
        <p className="text-slate-400 text-lg">
          Upload your raw application logs (.log, .json, .txt) and let AI uncover the root cause and generate a timeline.
        </p>
      </div>

      <div
        className={`w-full p-12 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all bg-slate-900/50 backdrop-blur-sm shadow-xl
          ${isDragActive ? 'border-cyan-500 bg-cyan-500/5 shadow-cyan-500/10' : 'border-slate-700 hover:border-slate-500'}
          ${file ? 'border-emerald-500/50 bg-emerald-500/5' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          id="file-upload" 
          className="hidden" 
          accept=".log,.txt,.json"
          onChange={handleChange}
        />
        
        {file ? (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <p className="text-xl text-slate-200 font-medium mb-2">{file.name}</p>
            <p className="text-slate-500 text-sm mb-8">{(file.size / 1024).toFixed(2)} KB</p>
            
            <div className="flex space-x-4">
              <button 
                onClick={() => setFile(null)}
                className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit}
                className="px-8 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-medium shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
              >
                Analyze Target Logs
              </button>
            </div>
          </div>
        ) : (
          <label 
            htmlFor="file-upload" 
            className="flex flex-col items-center cursor-pointer w-full"
          >
            <div className="w-20 h-20 bg-slate-800 text-cyan-400 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-slate-900 group-hover:scale-105 transition-transform">
              <UploadCloud className="w-10 h-10" />
            </div>
            <p className="text-xl text-slate-300 font-medium mb-3">
              Drag & Drop your log file here
            </p>
            <p className="text-slate-500 mb-8">
              or click to browse from your computer
            </p>
            <div className="px-8 py-3 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700 transition-colors border border-slate-700">
              Select File
            </div>
          </label>
        )}
      </div>

      {error && (
        <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start w-full max-w-xl text-red-400">
          <AlertTriangle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}
