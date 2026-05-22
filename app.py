from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Load the trained model and scaler
try:
    model = joblib.load('svm_model.pkl')
    scaler = joblib.load('scaler.pkl')
    print("Model and scaler loaded successfully.")
except Exception as e:
    print(f"Error loading model or scaler. Ensure you have run train_and_save_model.py. Details: {e}")

# Expected top 5 features in exact order
FEATURES_DATA = [
    {
        'id': 'PPE',
        'name': 'PPE',
        'description': 'Pitch Period Entropy: Measure of variation in fundamental frequency.',
        'placeholder': 'e.g., 0.15 (Range: ~0.04 to 0.45)'
    },
    {
        'id': 'spread1',
        'name': 'spread1',
        'description': 'Nonlinear measure of fundamental frequency variation.',
        'placeholder': 'e.g., -5.5 (Range: ~-8.0 to -2.0)'
    },
    {
        'id': 'MDVP:Fo(Hz)',
        'name': 'MDVP:Fo(Hz)',
        'description': 'Average vocal fundamental frequency.',
        'placeholder': 'e.g., 150.0 (Range: ~80 to 260 Hz)'
    },
    {
        'id': 'spread2',
        'name': 'spread2',
        'description': 'Nonlinear measure of fundamental frequency variation.',
        'placeholder': 'e.g., 0.25 (Range: ~0.006 to 0.45)'
    },
    {
        'id': 'MDVP:Flo(Hz)',
        'name': 'MDVP:Flo(Hz)',
        'description': 'Minimum vocal fundamental frequency.',
        'placeholder': 'e.g., 100.0 (Range: ~65 to 240 Hz)'
    }
]

FEATURE_NAMES = [f['name'] for f in FEATURES_DATA]

@app.route('/api/features', methods=['GET'])
def get_features():
    return jsonify({'features': FEATURES_DATA})

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        features = data.get('features')
        
        if not features or len(features) != len(FEATURE_NAMES):
            return jsonify({'error': f'Expected {len(FEATURE_NAMES)} features.'}), 400
            
        # Convert to numpy array and reshape
        features_array = np.array(features).reshape(1, -1)
        
        # Scale features
        scaled_features = scaler.transform(features_array)
        
        # Predict
        prediction = model.predict(scaled_features)
        probability = model.predict_proba(scaled_features)[0]
        
        is_parkinsons = bool(prediction[0] == 1)
        confidence = float(max(probability) * 100)
        
        return jsonify({
            'success': True,
            'is_parkinsons': is_parkinsons,
            'confidence': round(confidence, 2)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
