
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import math
from pathlib import Path
app = Flask(__name__)
CORS(app)

# Load trained model

BASE_DIR = Path(__file__).resolve().parent.parent
model_path = BASE_DIR / "models" / "crop_recommendation_model.pkl"

model = joblib.load(model_path)

print("Crop recommendation model loaded successfully!")



@app.route('/')
def home():
    return jsonify({
        "message": "Crop Recommendation API is running!",
        "status": "success"
    })

@app.route('/predict', methods=['POST'])
def predict():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Please provide valid JSON data."
            }), 400

        features = [
            "N", "P", "K",
            "temperature", "humidity",
            "ph", "rainfall"
        ]

        if not all(feature in data for feature in features):
            return jsonify({
                "error": "Please provide all seven agricultural inputs."
            }), 400

        values = [float(data[feature]) for feature in features]

        if not all(math.isfinite(value) for value in values):
            return jsonify({
                "error": "Inputs must contain finite numbers."
            }), 400

               # Validate inputs against the training dataset boundaries.
        input_ranges = {
            "N": (0, 140, "Nitrogen"),
            "P": (5, 145, "Phosphorus"),
            "K": (5, 205, "Potassium"),
            "temperature": (8.825674745, 43.67549305, "Temperature"),
            "humidity": (14.25803981, 99.98187601, "Humidity"),
            "ph": (3.504752314, 9.93509073, "Soil pH"),
            "rainfall": (20.21126747, 298.5601175, "Rainfall")
        }

        for feature, (minimum, maximum, label) in input_ranges.items():
            value = data[feature]

            if not minimum <= float(value) <= maximum:
                return jsonify({
                    "error": (
                        f"{label} must be within the accepted range "
                        f"of {minimum:g} to {maximum:g}."
                    )
                }), 400

        input_data = pd.DataFrame(
            [values],
            columns=features
        )

        probabilities = model.predict_proba(input_data)[0]

        top_indices = probabilities.argsort()[-3:][::-1]

        recommendations = []

        for index in top_indices:
            recommendations.append({
                "crop": str(model.classes_[index]),
                "probability": round(
                    float(probabilities[index]) * 100, 2
                )
            })

        return jsonify({
            "status": "success",
            "recommendations": recommendations
        })

    except (ValueError, TypeError):
        return jsonify({
            "error": "All agricultural inputs must be valid numbers."
        }), 400

    except Exception:
        return jsonify({
            "error": "An internal server error occurred."
        }), 500


if __name__ == '__main__':
    app.run(debug=False, port=5000)
