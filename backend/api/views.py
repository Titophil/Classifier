import numpy as np
import os
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
from .serializers import PredictionSerializer
from tensorflow import keras
from tensorflow.keras import mixed_precision

# Custom InputLayer to handle batch_shape
class CustomInputLayer(keras.layers.InputLayer):
    def __init__(self, **kwargs):
        if 'batch_shape' in kwargs:
            kwargs['input_shape'] = kwargs.pop('batch_shape')[1:]  # Remove batch dimension
        super().__init__(**kwargs)

MODEL_PATH = os.path.join(settings.BASE_DIR, 'Assets', "classifier.keras")
try:
    model = keras.models.load_model(
        MODEL_PATH,
        compile=False,
        custom_objects={
            "InputLayer": CustomInputLayer,
            "DTypePolicy": mixed_precision.Policy  # Handle DTypePolicy from Kaggle
        }
    )
    print("Model loaded successfully!")
    print(model.summary())  # Debug: Print model architecture
except Exception as e:
    print(f"Error loading model: {e}")

class PredictView(APIView):
    def post(self, request):
        serializer = PredictionSerializer(data=request.data)
        if serializer.is_valid():
            input_data = np.array(serializer.validated_data['data']).reshape(1, 187, 1)
            prediction = model.predict(input_data)
            predicted_class = int(np.argmax(prediction, axis=1)[0])
            confidence = float(np.max(prediction, axis=1)[0])

            return Response({
                "predicted_class": predicted_class,
                "confidence": confidence
            }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)