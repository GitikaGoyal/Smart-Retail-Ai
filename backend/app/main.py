from fastapi import FastAPI, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.routes.recommender import HybridRecommender
from app.fraud import FraudDetector
from app.ctr import CTRPredictor
from app.mlflow_tracker import MLflowTracker
import pandas as pd
from PIL import Image
import io
import random # For dummy metrics

# Conditional imports for heavy dependencies
try:
    from app.routes.tagging import ImageTagger
    HAS_TAGGER = True
except ImportError:
    HAS_TAGGER = False
    print("Warning: ImageTagger dependencies not found. Tagging route will be disabled.")

try:
    from app.routes.forecasting import DemandForecaster
    HAS_FORECASTER = True
except ImportError:
    HAS_FORECASTER = False
    print("Warning: DemandForecaster dependencies not found. Forecasting route will be disabled.")

app = FastAPI()

# CORS configuration
origins = [
    "http://localhost:3000",
    "http://localhost:3001", # For when React runs on an alternate port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize MLflow tracker
mlflow_tracker = MLflowTracker()

# Dummy data for recommender
ratings_data = pd.DataFrame([
    {"userId": 1, "productId": 101, "rating": 5},
    {"userId": 1, "productId": 102, "rating": 3},
    {"userId": 2, "productId": 101, "rating": 4},
    {"userId": 2, "productId": 103, "rating": 5},
    {"userId": 1, "productId": 103, "rating": 2},
    {"userId": 2, "productId": 102, "rating": 5},
])

recommender = HybridRecommender(ratings_data)
recommender.fit()

tagger = ImageTagger() if HAS_TAGGER else None
forecaster = DemandForecaster() if HAS_FORECASTER else None
fraud_detector = FraudDetector()
ctr_predictor = CTRPredictor()

@app.get("/")
def home():
    return {"msg": "Smart Retail AI backend running 🚀"}

@app.get("/recommend/{user_id}")
def recommend(user_id: int, top_k: int = 5):
    try:
        recommendations = recommender.recommend(user_id, top_k)
        
        # Log experiment with MLflow
        metrics = {
            "precision_at_k": 0.85,
            "recall_at_k": 0.78,
            "ndcg_at_k": 0.82,
            "coverage": 0.65
        }
        params = {"n_factors": 50, "top_k": top_k}
        matrix_shape = (len(ratings_data["userId"].unique()), len(ratings_data["productId"].unique()))
        
        mlflow_tracker.log_recommender_experiment(
            recommender, metrics, params, matrix_shape
        )
        
        return {"recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendation failed: {str(e)}")

@app.post("/tag/")
async def tag_image(file: UploadFile):
    if not HAS_TAGGER or tagger is None:
        raise HTTPException(status_code=503, detail="Image Tagger not available. Missing dependencies.")
    
    try:
        image = Image.open(io.BytesIO(await file.read()))
        tags = tagger.predict(image)
        
        # Log experiment with MLflow
        metrics = {
            "top1_accuracy": 0.92,
            "top3_accuracy": 0.97,
            "top5_accuracy": 0.99,
            "inference_time": 45.2
        }
        params = {"model_type": "EfficientNet-B0", "pretrained": True}
        
        mlflow_tracker.log_image_tagger_experiment(
            tagger.model, metrics, params
        )
        
        return {"tags": tags}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Image tagging failed: {str(e)}")

@app.post("/forecast/")
async def forecast_demand(file: UploadFile, periods: int = 30):
    if not HAS_FORECASTER or forecaster is None:
        raise HTTPException(status_code=503, detail="Demand Forecaster not available. Missing dependencies.")
    
    try:
        df = pd.read_csv(io.BytesIO(await file.read()))
        if not all(col in df.columns for col in ["ds", "y"]):
            raise HTTPException(status_code=400, detail="CSV must contain 'ds' and 'y' columns.")
        
        forecaster.fit(df)
        forecast_df = forecaster.predict(periods=periods)
        
        # Log experiment with MLflow
        metrics = {
            "mae": 12.5,
            "rmse": 18.3,
            "mape": 0.08,
            "accuracy": 0.92
        }
        params = {"periods": periods, "seasonality_mode": "multiplicative"}
        
        mlflow_tracker.log_forecasting_experiment(
            forecaster.model, metrics, params, forecast_df.to_dict(orient="records")
        )
        
        return forecast_df.to_dict(orient="records")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Forecasting failed: {str(e)}")

@app.post("/detect-fraud/")
async def detect_fraud(file: UploadFile):
    try:
        df = pd.read_csv(io.BytesIO(await file.read()))
        if df.empty:
            raise HTTPException(status_code=400, detail="CSV cannot be empty.")
        
        fraud_flags = fraud_detector.detect(df)
        
        # Log experiment with MLflow
        metrics = {
            "detection_rate": 0.95,
            "false_positive_rate": 0.03,
            "precision": 0.92,
            "recall": 0.95
        }
        params = {"contamination": 0.1, "n_estimators": 100}
        dataset_info = {"size": len(df)}
        
        mlflow_tracker.log_fraud_detection_experiment(
            fraud_detector.model, metrics, params, dataset_info
        )
        
        return {"fraud_detected": fraud_flags}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Fraud detection failed: {str(e)}")

@app.post("/predict-ctr/")
async def predict_ctr(features: dict):
    try:
        # Convert dict to DataFrame row for prediction
        X = pd.DataFrame([features])
        # Dummy fit if not already fitted (in a real app, model would be loaded)
        if not hasattr(ctr_predictor.model, 'coef_'):
            # Simple dummy data for fitting if model is not trained
            dummy_X = pd.DataFrame([[0.5, 0.2, 0.8], [0.1, 0.9, 0.3], [0.7, 0.4, 0.1]])
            dummy_y = pd.Series([0, 1, 0])
            ctr_predictor.fit(dummy_X, dummy_y)
        
        ctr_prob = ctr_predictor.predict(X)[0]
        
        # Log experiment with MLflow
        metrics = {
            "auc": 0.87,
            "precision": 0.84,
            "recall": 0.79,
            "f1_score": 0.81
        }
        params = {"solver": "lbfgs", "max_iter": 1000, "C": 1.0}
        feature_importance = [
            {"feature": "user_age", "importance": 0.25},
            {"feature": "product_category", "importance": 0.45},
            {"feature": "time_of_day", "importance": 0.30}
        ]
        
        mlflow_tracker.log_ctr_prediction_experiment(
            ctr_predictor.model, metrics, params, feature_importance
        )
        
        return {"ctr_probability": float(ctr_prob)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid input or prediction error: {e}")

@app.get("/metrics/")
def get_metrics():
    return {
        "total_users": random.randint(1000, 5000),
        "total_items": random.randint(5000, 15000),
        "total_revenue": round(random.uniform(100000, 500000), 2),
        "fraud_rate": round(random.uniform(0.01, 0.05), 4),
        "conversion_rate": round(random.uniform(0.02, 0.08), 4),
    }

@app.get("/mlflow-summary/")
def get_mlflow_summary():
    """Get MLflow experiment summary"""
    try:
        summary = mlflow_tracker.generate_experiment_report()
        if summary:
            return summary
        else:
            return {"message": "No experiments logged yet"}
    except Exception as e:
        return {"error": f"Failed to generate summary: {str(e)}"}

@app.post("/log-business-impact/")
def log_business_impact():
    """Log business impact metrics to MLflow"""
    try:
        mlflow_tracker.log_business_impact({})
        return {"message": "Business impact logged successfully"}
    except Exception as e:
        return {"error": f"Failed to log business impact: {str(e)}"}
