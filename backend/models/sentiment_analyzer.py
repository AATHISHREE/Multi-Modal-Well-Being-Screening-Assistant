from transformers import pipeline

sentiment_analyzer = pipeline("sentiment-analysis")

def analyze_text_sentiment(text):
    result = sentiment_analyzer(text)[0]
    return {
        'sentiment': result['label'],
        'confidence': result['score']
    }