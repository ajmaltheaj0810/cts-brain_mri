import io
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

# --- Model Definition (from evaluate_model.py) ---
class SEBlock(nn.Module):
    """Squeeze-and-Excitation block"""
    def __init__(self, channel, reduction=16):
        super(SEBlock, self).__init__()
        self.avg_pool = nn.AdaptiveAvgPool2d(1)
        self.fc = nn.Sequential(
            nn.Linear(channel, channel // reduction, bias=False),
            nn.ReLU(inplace=True),
            nn.Linear(channel // reduction, channel, bias=False),
            nn.Sigmoid()
        )

    def forward(self, x):
        b, c, _, _ = x.size()
        y = self.avg_pool(x).view(b, c)
        y = self.fc(y).view(b, c, 1, 1)
        return x * y.expand_as(x)

class ImprovedModel(nn.Module):
    """Same model architecture as used in training"""
    def __init__(self, num_classes=4, dropout_rate=0.3):
        super(ImprovedModel, self).__init__()
        self.backbone = models.efficientnet_b0(pretrained=False)
        num_features = self.backbone.classifier[1].in_features
        self.backbone.classifier = nn.Identity()
        self.se_block = SEBlock(1280)
        self.classifier = nn.Sequential(
            nn.Linear(num_features, 1024),
            nn.BatchNorm1d(1024),
            nn.ReLU(inplace=True),
            nn.Dropout(dropout_rate),
            nn.Linear(1024, 512),
            nn.BatchNorm1d(512),
            nn.ReLU(inplace=True),
            nn.Dropout(dropout_rate * 0.8),
            nn.Linear(512, 256),
            nn.BatchNorm1d(256),
            nn.ReLU(inplace=True),
            nn.Dropout(dropout_rate * 0.6),
            nn.Linear(256, 128),
            nn.BatchNorm1d(128),
            nn.ReLU(inplace=True),
            nn.Dropout(dropout_rate * 0.4),
            nn.Linear(128, num_classes)
        )

    def forward(self, x):
        features = self.backbone.features(x)
        features = self.se_block(features)
        features = torch.nn.functional.adaptive_avg_pool2d(features, 1)
        features = features.view(features.size(0), -1)
        output = self.classifier(features)
        return output

# --- FastAPI App Initialization ---
app = FastAPI()

# --- CORS Middleware ---
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Model Loading ---
model = ImprovedModel(num_classes=4)

try:
    checkpoint = torch.load("../model/best_model.pth", map_location=torch.device('cpu'))
    model.load_state_dict(checkpoint['model_state_dict'])
except KeyError:
    model.load_state_dict(torch.load("../model/best_model.pth", map_location=torch.device('cpu')))
except Exception as e:
    print(f"Error loading model: {e}")

model.eval()

# --- Image Transformations ---
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

# --- Class Names ---
class_names = ['GLIOMA', 'MENINGIOMA', 'NOTUMOR', 'PITUITARY']

# --- API Endpoints ---
@app.get("/")
def read_root():
    return {"message": "MRI-Scan-AI-Backend is running."}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    image_data = await file.read()
    image = Image.open(io.BytesIO(image_data)).convert("RGB")
    input_tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        output = model(input_tensor)
        probabilities = torch.nn.functional.softmax(output, dim=1)
        confidence, predicted_class_idx = torch.max(probabilities, 1)

    predicted_class_name = class_names[predicted_class_idx.item()]
    confidence_score = confidence.item()

    return {
        "prediction": predicted_class_name,
        "confidence": confidence_score
    }