import pandas as pd
import numpy as np
from sklearn.decomposition import TruncatedSVD
from sklearn.metrics.pairwise import cosine_similarity

class HybridRecommender:
    def __init__(self, ratings: pd.DataFrame, n_factors=20):
        self.ratings = ratings
        self.n_factors = n_factors
        self.user_ids = []
        self.item_ids = []
        self.user_factors = None
        self.item_factors = None
        self.item_similarity = None

    def fit(self):
        user_item_matrix = self.ratings.pivot_table(
            index="userId", columns="productId", values="rating"
        ).fillna(0)

        self.user_ids = list(user_item_matrix.index)
        self.item_ids = list(user_item_matrix.columns)

        # Ensure n_components does not exceed number of item columns
        num_items = max(1, user_item_matrix.shape[1])
        n_components = max(1, min(self.n_factors, num_items))
        svd = TruncatedSVD(n_components=n_components)
        self.user_factors = svd.fit_transform(user_item_matrix)
        self.item_factors = svd.components_.T
        self.item_similarity = cosine_similarity(user_item_matrix.T)

    def recommend(self, user_id, top_k=5, alpha=0.6):
        if user_id not in self.user_ids:
            return []

        user_idx = self.user_ids.index(user_id)
        svd_scores = np.dot(self.user_factors[user_idx], self.item_factors.T)

        user_ratings = self.ratings[self.ratings.userId == user_id]
        liked_items = user_ratings[user_ratings.rating >= 4].productId.values

        sim_scores = np.zeros(len(self.item_ids))
        if len(liked_items) > 0:
            liked_idx = [self.item_ids.index(pid) for pid in liked_items if pid in self.item_ids]
            if liked_idx:
                sim_scores = self.item_similarity[liked_idx].mean(axis=0)

        final_scores = alpha * svd_scores + (1 - alpha) * sim_scores
        rated_items = set(user_ratings.productId)

        recs = [
            (self.item_ids[i], float(score))
            for i, score in enumerate(final_scores)
            if self.item_ids[i] not in rated_items
        ]
        recs.sort(key=lambda x: x[1], reverse=True)
        return recs[:top_k]
