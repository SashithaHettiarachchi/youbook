import torch
import torchvision.transforms as transforms
from torchvision import models
from PIL import Image
import sys
import os

# ---------------------------
# BASIC SAFETY CHECK
# ---------------------------
if len(sys.argv) < 2:
    print("error")
    sys.exit(1)

image_path = sys.argv[1]

if not os.path.exists(image_path):
    print("error")
    sys.exit(1)

device = torch.device("cpu")

try:
    # ---------------------------
    # LOAD MODEL (MATCH TRAINING)
    # ---------------------------
    model = models.resnet18(weights=None)

    model.fc = torch.nn.Sequential(
        torch.nn.Dropout(0.5),
        torch.nn.Linear(model.fc.in_features, 5)
    )

    model_path = os.path.join(os.path.dirname(__file__), "best_fer_5class_model.pth")

    model.load_state_dict(torch.load(model_path, map_location=device))
    model.to(device)
    model.eval()

    classes = ["angry", "fear", "happy", "neutral", "sad"]

    # ---------------------------
    # IMAGE TRANSFORM (MATCH TRAINING)
    # ---------------------------
    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.Grayscale(num_output_channels=3),
        transforms.ToTensor(),
    ])

    # ---------------------------
    # LOAD IMAGE
    # ---------------------------
    image = Image.open(image_path).convert("L")
    image = transform(image).unsqueeze(0).to(device)

    # ---------------------------
    # PREDICTION
    # ---------------------------
    with torch.no_grad():
        outputs = model(image)
        _, predicted = torch.max(outputs, 1)

    predicted_index = predicted.item()

    if predicted_index < 0 or predicted_index >= len(classes):
        print("error")
    else:
        print(classes[predicted_index])

except Exception as e:
    # TEMP DEBUG MODE (you can change to print("error") later)
    print("DEBUG ERROR:", str(e))
