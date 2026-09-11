try:
    from transformers import pipeline
except ImportError:  # pragma: no cover
    pipeline = None

from textblob import TextBlob

sentiment_analyzer = pipeline("sentiment-analysis") if pipeline else None


def analyze_text_sentiment(text):
    if sentiment_analyzer:
        result = sentiment_analyzer(text)[0]
        return {
            'sentiment': result['label'],
            'confidence': result['score']
        }

    blob = TextBlob(text)
    polarity = blob.sentiment.polarity
    label = 'positive' if polarity > 0.1 else 'negative' if polarity < -0.1 else 'neutral'
    confidence = abs(polarity) if abs(polarity) <= 1 else 1.0
    return {
        'sentiment': label,
        'confidence': round(confidence, 3)
    }