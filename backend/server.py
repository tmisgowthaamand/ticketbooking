from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List
from datetime import datetime

from models import (
    User, UserCreate, UserUpdate,
    Ticket, TicketCreate,
    SmartServicePayment, SmartServicePaymentCreate,
    Route
)
from data import LOCATIONS, generate_routes

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Collections
users_collection = db.users
tickets_collection = db.tickets
payments_collection = db.smart_service_payments

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Default user ID for demo
DEFAULT_USER_ID = "user_demo123"

# Initialize default user on startup
@app.on_event("startup")
async def startup_event():
    # Create default user if not exists
    existing_user = await users_collection.find_one({"userId": DEFAULT_USER_ID})
    if not existing_user:
        default_user = User(
            userId=DEFAULT_USER_ID,
            name="Rajesh Kumar",
            email="rajesh.kumar@email.com",
            phone="+91 98765 43210",
            stats={"totalTrips": 24, "totalSpent": 840, "totalSaved": 120}
        )
        await users_collection.insert_one(default_user.dict())
        logging.info("Default user created")

# Routes
@api_router.get("/")
async def root():
    return {"message": "Chennai One API", "version": "1.0.0"}

# Locations API
@api_router.get("/locations")
async def get_locations():
    return {"locations": LOCATIONS}

# Routes Search API
@api_router.post("/routes/search")
async def search_routes(from_location: str, to_location: str):
    if not from_location or not to_location:
        raise HTTPException(status_code=400, detail="From and To locations are required")
    
    routes = generate_routes(from_location, to_location)
    return {"routes": routes}

# Ticket Booking API
@api_router.post("/tickets/book", response_model=Ticket)
async def book_ticket(ticket_data: TicketCreate):
    # Create ticket
    ticket = Ticket(**ticket_data.dict())
    
    # Insert into database
    await tickets_collection.insert_one(ticket.dict(by_alias=True))
    
    # Update user stats
    await users_collection.update_one(
        {"userId": ticket_data.userId},
        {
            "$inc": {
                "stats.totalTrips": 1,
                "stats.totalSpent": ticket_data.fare,
                "stats.totalSaved": max(0, 40 - ticket_data.fare)
            }
        }
    )
    
    return ticket

# Get User Tickets
@api_router.get("/tickets/user/{user_id}")
async def get_user_tickets(user_id: str):
    tickets = await tickets_collection.find({"userId": user_id}).sort("createdAt", -1).to_list(100)
    return {"tickets": tickets}

# Get Single Ticket
@api_router.get("/tickets/{ticket_id}")
async def get_ticket(ticket_id: str):
    ticket = await tickets_collection.find_one({"id": ticket_id})
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return ticket

# Smart Services Payment
@api_router.post("/smart-services/pay", response_model=SmartServicePayment)
async def pay_smart_service(payment_data: SmartServicePaymentCreate):
    # Create payment
    payment = SmartServicePayment(
        **payment_data.dict(),
        date=datetime.now().strftime("%Y-%m-%d")
    )
    
    # Insert into database
    await payments_collection.insert_one(payment.dict())
    
    return payment

# Get Smart Services Payment History
@api_router.get("/smart-services/history/{user_id}")
async def get_payment_history(user_id: str):
    payments = await payments_collection.find({"userId": user_id}).sort("createdAt", -1).to_list(100)
    return {"payments": payments}

# User Profile APIs
@api_router.get("/user/{user_id}", response_model=User)
async def get_user(user_id: str):
    user = await users_collection.find_one({"userId": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user)

@api_router.put("/user/{user_id}", response_model=User)
async def update_user(user_id: str, user_data: UserUpdate):
    # Update user
    update_data = {k: v for k, v in user_data.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    result = await users_collection.update_one(
        {"userId": user_id},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    user = await users_collection.find_one({"userId": user_id})
    return User(**user)

# Create User
@api_router.post("/user/create", response_model=User)
async def create_user(user_data: UserCreate):
    user = User(**user_data.dict())
    await users_collection.insert_one(user.dict())
    return user

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()