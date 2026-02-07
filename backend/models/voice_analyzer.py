import librosa
import numpy as np

def extract_voice_features(audio_path):
    # Load audio
    y, sr = librosa.load(audio_path)
    
    # Extract features
    pitch = librosa.yin(y, fmin=50, fmax=500)
    energy = np.sum(y**2) / len(y)
    speech_rate = len(librosa.effects.split(y)) / (len(y)/sr)
    
    return {
        'avg_pitch': np.mean(pitch),
        'energy': energy,
        'speech_rate': speech_rate
    }