                                                                                                                # app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Load trained model and model columns
try:
    print("🔄 Loading model files...")
    model = joblib.load('demand_model.pkl')
    model_columns = joblib.load('model_columns.pkl')
    print("✅ Model loaded successfully")
except Exception as e:
    print(f"❌ Error loading model: {str(e)}")
    raise

# Define prediction endpoint
@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    df = pd.DataFrame([data])
    df = pd.get_dummies(df)
    df = df.reindex(columns=model_columns, fill_value=0)
    prediction = model.predict(df)[0]
    return jsonify({'predicted_demand': prediction})

# Run Flask app
if __name__ == "__main__":
    print("🚀 Flask server is starting...")   # <-- add this line
    app.run(host='0.0.0.0', port=5000, debug=True)
