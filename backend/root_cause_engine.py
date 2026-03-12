def detect_root_cause(parsed_logs: list, error_patterns: dict) -> dict:
    """Estimates the likely root cause of a failure."""
    if not error_patterns:
        return {"None Detected": 100}
        
    probabilities = {}
    
    # Simple rule-based engine:
    # 1. High frequency errors get priority
    # 2. First critical error gets an edge
    
    total_errors = sum(error_patterns.values())
    
    first_error_type = None
    for log in parsed_logs:
        if log['level'] == 'ERROR':
            from error_analyzer import categorize_error
            first_error_type = categorize_error(log['message'])
            break
            
    # Calculate base probabilities from frequency
    for err, count in error_patterns.items():
        prob = int((count / total_errors) * 100)
        # Give a boost to the first occurring error
        if err == first_error_type:
            prob += 15 # Arbitrary boost
            
        probabilities[err] = prob
        
    # Normalize back to 100%
    total_prob = sum(probabilities.values())
    if total_prob > 0:
        normalized = {k: int((v / total_prob) * 100) for k, v in probabilities.items()}
    else:
        normalized = {}
        
    # Sort descending
    sorted_probs = dict(sorted(normalized.items(), key=lambda item: item[1], reverse=True))
    
    return sorted_probs
