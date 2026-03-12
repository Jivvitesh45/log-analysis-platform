import os
import json
import requests

def generate_ai_insights(timeline: list, error_patterns: dict, root_causes: dict) -> dict:
    """Uses LLM to generate plain english explanation and suggested fixes."""
    
    api_key = os.getenv("OPENAI_API_KEY")
    
    # Mocking response if no API key is provided
    if not api_key:
        most_likely_cause = next(iter(root_causes.keys())) if root_causes else "Unknown Exception"
        
        explanation = f"Analysis indicates that the primary cause of the incident was a '{most_likely_cause}'. "
        if len(timeline) >= 2:
            explanation += f"The incident traces back to events near {timeline[0]['time']} and rapidly escalated. "
            
        explanation += f"The system detected multiple error patterns ({len(error_patterns)} distinct types), suggesting a cascading failure triggered by the initial breakdown. It is highly recommended to investigate the services responsible for this component immediately."
        
        fixes = [
            f"Investigate the '{most_likely_cause}' directly in recent deployment logs.",
            "Implement a retry mechanism with exponential delay backoff for the failing service.",
            "Review resource allocation limits (e.g. memory, DB connections) to prevent timeout spikes."
        ]
        
        return {
            "explanation": explanation,
            "suggested_fixes": fixes
        }
        
    prompt = f"""
    You are a senior site reliability engineer analyzing a production incident.
    Based on the following data, provide a human-readable explanation of what happened 
    and provide 3-5 actionable suggested fixes.
    
    Incident Timeline:
    {json.dumps(timeline, indent=2)}
    
    Error Patterns:
    {json.dumps(error_patterns, indent=2)}
    
    Root Cause Probabilities:
    {json.dumps(root_causes, indent=2)}
    
    Return your response strictly in JSON format as follows:
    {{
        "explanation": "String explaining the incident clearly...",
        "suggested_fixes": [
            "String suggestion 1",
            "String suggestion 2"
        ]
    }}
    """
    
    try:
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
        data = {
            "model": "gpt-3.5-turbo",
            "messages": [
                {"role": "system", "content": "You are a helpful DevOps assistant."},
                {"role": "user", "content": prompt}
            ],
            "response_format": { "type": "json_object" }
        }
        response = requests.post("https://api.openai.com/v1/chat/completions", headers=headers, json=data)
        response.raise_for_status()
        result = json.loads(response.json()["choices"][0]["message"]["content"])
        return result
    except Exception as e:
        return {
            "explanation": f"AI summarization failed dynamically: {str(e)}",
            "suggested_fixes": [
                "Manually review the root causes",
                "Ensure stable connection to OpenAI API"
            ]
        }
