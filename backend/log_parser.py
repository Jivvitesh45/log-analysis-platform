import re
from datetime import datetime

# Common log level keywords
LOG_LEVELS = r'(?i)\b(INFO|WARN|WARNING|ERROR|ERR|DEBUG|CRITICAL|FATAL|TRACE)\b'

# Try to capture various timestamp formats:
# 1. YYYY-MM-DD HH:MM:SS
# 2. ISO 8601 (YYYY-MM-DDTHH:MM:SS.mmmZ)
# 3. MMM DD HH:MM:SS (syslog)
TIMESTAMP_PATTERN = r'(\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})'

def extract_level(line):
    match = re.search(LOG_LEVELS, line)
    if match:
        lvl = match.group(1).upper()
        if lvl == 'ERR': return 'ERROR'
        if lvl == 'WARNING': return 'WARN'
        return lvl
    return 'UNKNOWN'

def extract_timestamp(line):
    match = re.search(TIMESTAMP_PATTERN, line)
    if match:
        return match.group(1)
    return None

def parse_log_content(raw_content: str):
    """
    Parses raw log text and extracts structured data generically.
    """
    parsed_logs = []
    lines = raw_content.split('\n')
    
    current_log = None
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        timestamp = extract_timestamp(line)
        level = extract_level(line)
        
        # If we find a timestamp, we treat it as a new log entry
        if timestamp:
            # Try to guess a service (often in brackets or just after timestamp/level)
            service = "AppService"
            service_match = re.search(r'\[(.*?)\]', line)
            if service_match and service_match.group(1).upper() != level:
                service = service_match.group(1).strip()
            else:
                # Fallback: extract the first word that resembles a PascalCase/camelCase word
                svc_match = re.search(r'\b([A-Z][a-zA-Z]+Service)\b', line)
                if svc_match:
                    service = svc_match.group(1)
                    
            if current_log:
                parsed_logs.append(current_log)
                
            current_log = {
                "timestamp": timestamp,
                "level": level if level != 'UNKNOWN' else 'INFO', # default level
                "service": service,
                "message": line
            }
        else:
            # If no timestamp, append it to the previous log
            if current_log:
                current_log["message"] += f" | {line}"
            else:
                current_log = {
                    "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    "level": level if level != 'UNKNOWN' else 'INFO',
                    "service": "UnknownService",
                    "message": line
                }
                
    if current_log:
        parsed_logs.append(current_log)
    
    return parsed_logs
