# Intelligent Log Analysis Platform

## Project Overview
The Intelligent Log Analysis Platform is designed to help developers and DevOps engineers rapidly diagnose production incidents. By simply uploading application logs, the system automatically parses the data, identifies error patterns, reconstructs a chronological incident timeline, estimates the most probable root cause, and utilizes AI to explain the failure in plain English, along with actionable suggested fixes.

This platform is structured for a 24-hour hackathon: modular, easy to demonstrate, and visually impactful.

## Technology Stack
- **Frontend**: React (Vite), TailwindCSS, Chart.js, Lucide Icons, Axios.
- **Backend**: Python, FastAPI.
- **AI Integration**: OpenAI API (optional drop-in via environment variables; includes a mock fallback for hackathon display).

## Prerequisites
Ensure you have the following installed:
- Node.js (v16+)
- Python (3.9+)

## Setup Instructions

### 1. Clone or Download the Project
```bash
cd log-analysis-platform
```

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```
3. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
4. (Optional) Set your OpenAI API key for real AI insights:
   ```bash
   # On Windows
   set OPENAI_API_KEY=your_api_key_here
   # On macOS/Linux
   export OPENAI_API_KEY=your_api_key_here
   ```
5. Start the FastAPI server:
   ```bash
   python main.py
   ```
   *The API will run on `http://127.0.0.1:8000`.*

### 3. Frontend Setup
1. Open a **new terminal** and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the required Node.js packages:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173`.*

## How to Test and Demonstrate

1. Open your browser to the frontend URL (`http://localhost:5173`).
2. You will see the "Pinpoint Production Issues in Seconds" drag-and-drop interface.
3. Click "Select File" or drag the sample log file.
   - The sample file is located at `datasets/sample_logs/production.log`.
4. Click "Analyze Target Logs".
5. The system will display the Loading state, process the file through the Fast API backend, and return the comprehensive dashboard:
   - **AI Incident Analysis**: Explains what happened.
   - **Suggested Fixes**: Direct action items.
   - **Error Frequency**: Bar chart of grouped errors.
   - **Root Cause Probability**: Pie chart of likely failure points.
   - **Incident Timeline**: Chronological flow of critical events.

## Architecture

Please refer to `architecture.md` for a detailed breakdown of the internal data flow, layers, and modules.
