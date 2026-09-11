try:
    import librosa
except ImportError:  # pragma: no cover
    librosa = None

import numpy as np


def extract_voice_features(audio_path):
    if librosa is None:
        return {
            'avg_pitch': 0.0,
            'energy': 0.0,
            'speech_rate': 0.0,
            'fallback': 'librosa_not_installed'
        }

    y, sr = librosa.load(audio_path)
    pitch = librosa.yin(y, fmin=50, fmax=500)
    energy = np.sum(y ** 2) / len(y)
    speech_rate = len(librosa.effects.split(y)) / (len(y) / sr)

    return {
        'avg_pitch': float(np.mean(pitch)),
        'energy': float(energy),
        'speech_rate': float(speech_rate)
    }