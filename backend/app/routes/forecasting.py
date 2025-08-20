import pandas as pd
from prophet import Prophet

class DemandForecaster:
    def __init__(self):
        self.model = Prophet()

    def fit(self, df):
        # df = DataFrame with columns ["ds", "y"]
        self.model.fit(df)

    def predict(self, periods=30):
        future = self.model.make_future_dataframe(periods=periods)
        forecast = self.model.predict(future)
        return forecast[["ds", "yhat", "yhat_lower", "yhat_upper"]]
