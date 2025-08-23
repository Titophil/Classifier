from rest_framework import serializers

class PredictionSerializer(serializers.Serializer):
  
       data = serializers.ListField(
      child=serializers.FloatField()
)
    
   