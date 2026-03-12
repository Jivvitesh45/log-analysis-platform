def build_timeline(parsed_logs: list) -> list:
    """Sort logs chronologically and reconstruct a timeline."""
    # Ensure sorted by timestamp just in case
    sorted_logs = sorted(parsed_logs, key=lambda x: x['timestamp'])
    
    timeline = []
    
    # Simple logic: extract a summary string from critical workflows
    # In a real system, we'd trace request IDs, but for hackathon:
    for log in sorted_logs:
        # Include all ERRORs and WARNs, plus significant INFOs
        if log['level'] in ['ERROR', 'WARN'] or 'initiated' in log['message'] or 'started' in log['message'] or 'aborted' in log['message']:
            time_part = log['timestamp'].split()[1] if len(log['timestamp'].split()) > 1 else log['timestamp'][-8:]
            timeline.append({
                "time": time_part,
                "event": log['message'],
                "level": log['level']
            })
    
    # Return at most last 20 significant events
    return timeline[-20:]
