from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import json
import os
from .models import Attraction, Vendor, Itinerary, SustainabilityMetrics

app = FastAPI(title="Smart Sustainable Tourism Intelligence Platform (SSTIP) API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load seed data
DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "seed_data.json")

def load_data():
    with open(DATA_PATH, "r") as f:
        return json.load(f)

@app.get("/")
async def root():
    return {"message": "Welcome to SSTIP API - Mysore Pilot"}

@app.get("/attractions", response_model=List[Attraction])
async def get_attractions():
    data = load_data()
    return data["attractions"]

@app.get("/vendors", response_model=List[Vendor])
async def get_vendors():
    data = load_data()
    return data["vendors"]

@app.post("/itinerary/generate", response_model=Itinerary)
async def generate_itinerary(tourist_name: str, preferences: List[str]):
    # Mock AI logic for personalized itinerary
    data = load_data()
    attractions = data["attractions"]
    
    # Filter by sustainability and preferences (simplified)
    selected = [attractions[0], attractions[2]] # Mysore Palace and Zoo
    
    items = []
    for i, attr in enumerate(selected):
        items.append({
            "attraction_id": attr["id"],
            "time_slot": "Morning" if i == 0 else "Afternoon",
            "transport_mode": "EV Auto",
            "carbon_estimate": 0.5
        })
        
    return {
        "tourist_name": tourist_name,
        "items": items,
        "total_sustainability_score": 0.88,
        "is_eco_optimized": True
    }

@app.get("/analytics/sustainability", response_model=SustainabilityMetrics)
async def get_sustainability_metrics():
    return {
        "carbon_saved": 125.4,
        "waste_reduced": 45.0,
        "local_revenue_contribution": 50000.0,
        "community_impact_score": 0.92
    }
