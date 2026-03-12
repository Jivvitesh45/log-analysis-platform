from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json

from log_parser import parse_log_content
from error_analyzer import analyze_errors
from timeline_builder import build_timeline
from root_cause_engine import detect_root_cause
from ai_engine import generate_ai_insights

app = Flask(__name__)
# Allow CORS for frontend
CORS(app)

# In-memory storage for hackathon simplicity
app_state = {
    "raw_logs": "",
    "parsed_logs": [],
    "report": None
}

@app.route("/upload-log", methods=["POST"])
def upload_log():
    if 'file' not in request.files:
        return jsonify({"detail": "No file uploaded"}), 400
        
    file = request.files['file']
    if not file.filename.endswith(('.log', '.txt', '.json')):
        return jsonify({"detail": "Invalid file format"}), 400
    
    content = file.read()
    app_state["raw_logs"] = content.decode('utf-8', errors='ignore')
    app_state["report"] = None  # Reset report on new upload
    return jsonify({"message": f"Successfully uploaded {file.filename}", "size": len(app_state["raw_logs"])}), 200

@app.route("/analyze-log", methods=["POST"])
def analyze_log():
    try:
        if not app_state["raw_logs"]:
            return jsonify({"detail": "No logs uploaded yet."}), 400
        
        # 1. Parse logs
        parsed_data = parse_log_content(app_state["raw_logs"])
        app_state["parsed_logs"] = parsed_data
        
        # 2. Analyze errors
        error_patterns = analyze_errors(parsed_data)
        
        # 3. Build timeline
        timeline = build_timeline(parsed_data)
        
        # 4. Detect root cause
        root_causes = detect_root_cause(parsed_data, error_patterns)
        
        # 5. AI Insights (Explanation and Suggested Fixes)
        ai_insights = generate_ai_insights(timeline, error_patterns, root_causes)
        
        app_state["report"] = {
            "error_patterns": error_patterns,
            "incident_timeline": timeline,
            "root_cause_probability": root_causes,
            "ai_explanation": ai_insights.get("explanation", "AI explanation generation failed."),
            "suggested_fixes": ai_insights.get("suggested_fixes", [])
        }
        
        return jsonify({"message": "Analysis complete"}), 200
    except Exception as e:
        return jsonify({"detail": str(e)}), 500

@app.route("/incident-report", methods=["GET"])
def get_incident_report():
    if not app_state["report"]:
        return jsonify({"detail": "Analysis report not found. Please upload and analyze logs first."}), 404
    return jsonify(app_state["report"]), 200

if __name__ == "__main__":
    # Start the Flask app
    app.run(host="127.0.0.1", port=8000, debug=False)
