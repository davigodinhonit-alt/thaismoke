import pandas as pd
import numpy as np

def calculate_health_score(customer_data):
    """
    Calculates a customer health score (0-100).
    Logic: Usage (50%) + Support Sentiment (30%) + Renewal History (20%)
    """
    # Mock data processing for demonstration
    usage_score = customer_data.get('usage_frequency', 0) * 10
    sentiment_score = customer_data.get('support_sentiment', 0) * 10
    renewal_score = customer_data.get('is_premium', False) * 100

    score = (usage_score * 0.5) + (sentiment_score * 0.3) + (renewal_score * 0.2)
    return min(100, max(0, score))

if __name__ == "__main__":
    test_customer = {'usage_frequency': 8, 'support_sentiment': 9, 'is_premium': True}
    print(f"Health Score for Test Customer: {calculate_health_score(test_customer)}")
