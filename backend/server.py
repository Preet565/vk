from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Fan Message Models
class FanMessageCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class FanMessage(BaseModel):
    id: str
    name: str
    email: str
    message: str
    created_at: datetime
    is_read: bool = False

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Fan Message Routes
@api_router.post("/fan-messages")
async def create_fan_message(message_data: FanMessageCreate):
    try:
        message_dict = {
            "id": str(uuid.uuid4()),
            "name": message_data.name,
            "email": message_data.email,
            "message": message_data.message,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "is_read": False
        }
        
        result = await db.fan_messages.insert_one(message_dict)
        
        return {
            "success": True,
            "message": "Message received successfully",
            "data": {
                "id": message_dict["id"],
                "created_at": message_dict["created_at"]
            }
        }
    except Exception as e:
        logger.error(f"Error creating fan message: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit message")

@api_router.get("/fan-messages")
async def get_fan_messages():
    try:
        messages = await db.fan_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
        
        formatted_messages = []
        for msg in messages:
            # Convert ISO string back to datetime if needed
            created_at = msg.get("created_at")
            if isinstance(created_at, str):
                created_at = datetime.fromisoformat(created_at)
            
            formatted_messages.append({
                "id": msg.get("id"),
                "name": msg.get("name"),
                "email": msg.get("email"),
                "message": msg.get("message"),
                "created_at": created_at,
                "is_read": msg.get("is_read", False)
            })
        
        return {
            "success": True,
            "data": formatted_messages
        }
    except Exception as e:
        logger.error(f"Error retrieving fan messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to retrieve messages")

@api_router.get("/fan-messages/count")
async def get_fan_messages_count():
    try:
        count = await db.fan_messages.count_documents({})
        return {
            "success": True,
            "count": count
        }
    except Exception as e:
        logger.error(f"Error counting fan messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to count messages")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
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