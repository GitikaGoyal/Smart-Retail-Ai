import pandas as pd
from sklearn.ensemble import IsolationForest

class FraudDetector:
    def __init__(self):
        self.model = IsolationForest(contamination=0.05, random_state=42)

    def fit(self, df):
        self.model.fit(df)

    def detect(self, df):
        preds = self.model.predict(df)
        return (preds == -1).tolist()
