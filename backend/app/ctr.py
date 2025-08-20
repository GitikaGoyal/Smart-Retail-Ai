import numpy as np
from sklearn.linear_model import LogisticRegression

class CTRPredictor:
    def __init__(self):
        self.model = LogisticRegression()

    def fit(self, X, y):
        self.model.fit(X, y)

    def predict(self, X):
        return self.model.predict_proba(X)[:, 1]
