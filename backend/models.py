from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum

class SustainabilityBadge(str, Enum):
    BRONZE = "Bronze"
    SILVER = "Silver"
    GOLD = "Gold"
    PLATINUM = "Platinum"

class CrowdLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    VERY_HIGH = "Very High"

class Attraction(BaseModel):
    id: str
    name: str
    category: str
    description: str
    sustainability_score: float = Field(..., ge=0, le=1)
    estimated_crowd: CrowdLevel
    waste_management: str
    carbon_footprint: str

class Vendor(BaseModel):
    id: str
    name: str
    type: str
    products: List[str]
    sustainability_badge: SustainabilityBadge
    location: str

class ItineraryItem(BaseModel):
    attraction_id: str
    time_slot: str
    transport_mode: str
    carbon_estimate: float

class Itinerary(BaseModel):
    id: Optional[str] = None
    tourist_name: str
    items: List[ItineraryItem]
    total_sustainability_score: float
    is_eco_optimized: bool = True

class SustainabilityMetrics(BaseModel):
    carbon_saved: float # kg CO2
    waste_reduced: float # kg
    local_revenue_contribution: float # INR
    community_impact_score: float
