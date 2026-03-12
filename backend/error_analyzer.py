from collections import Counter
import re

def categorize_error(message: str) -> str:
    """Simplistic heuristic to group similar error messages, enhanced for generic logs."""
    msg_lower = message.lower()
    
    # Standard heuristics
    if 'timeout' in msg_lower: return 'Timeout Error'
    if 'connection' in msg_lower or 'network' in msg_lower: return 'Connection Error'
    if 'memory' in msg_lower: return 'Memory Spike'
    if 'api' in msg_lower or 'request ' in msg_lower or 'response ' in msg_lower: return 'API Failure'
    if 'retry' in msg_lower: return 'Retry Failure'
    if 'abort' in msg_lower: return 'Transaction Aborted'
    if 'auth' in msg_lower or 'unauthorized' in msg_lower or 'forbidden' in msg_lower: return 'Authentication / Authorization Error'
    if 'database' in msg_lower or 'db ' in msg_lower or 'sql' in msg_lower: return 'Database Error'
    if 'null pointer' in msg_lower or 'nil ' in msg_lower: return 'Null Reference Error'
    if 'not found' in msg_lower or '404' in msg_lower: return 'Not Found Error'
    
    # Generic fallback: Extra the first handful of words after the ERROR tag if possible
    # Just try to grab some meaningful chunks of text
    match = re.search(r'(?i)error\s+(.*)', message)
    if match:
        words = match.group(1).split()
        if len(words) > 0:
            return " ".join(words[:4]) + "..."
            
    # Absolute fallback
    return 'Unknown Application Error'

def analyze_errors(parsed_logs: list) -> dict:
    """Detects recurring errors and groups similar log messages."""
    error_counts = Counter()
    
    for log in parsed_logs:
        if log['level'] in ['ERROR', 'CRITICAL', 'FATAL']:
            category = categorize_error(log['message'])
            error_counts[category] += 1
            
    return dict(error_counts.most_common())
