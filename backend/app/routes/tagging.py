import torch
from torchvision.models import efficientnet_b0, EfficientNet_B0_Weights


class ImageTagger:
    def __init__(self):
        weights = EfficientNet_B0_Weights.DEFAULT
        self.model = efficientnet_b0(weights=weights)
        self.model.eval()
        self.transform = weights.transforms()
        self.labels = weights.meta.get("categories", [])

    def predict(self, image):
        img_t = self.transform(image).unsqueeze(0)
        with torch.no_grad():
            out = self.model(img_t)
            probs = torch.nn.functional.softmax(out[0], dim=0)
            top_probs, indices = torch.topk(probs, 3)
        idx_list = indices.tolist()
        return [self.labels[i] if i < len(self.labels) else str(int(i)) for i in idx_list]
