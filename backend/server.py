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
import asyncio
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend API setup
resend.api_key = os.environ.get('RESEND_API_KEY')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Define Models
class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    message: str
    language: str = "en"

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    language: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BookingRequest(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    date: str
    booking_type: str  # "lesson" or "rental"
    lesson_type: Optional[str] = None  # "beginner", "intermediate", "advanced"
    equipment_type: Optional[str] = None  # "ski", "snowboard", etc.
    group_size: Optional[str] = None
    language: str = "en"

class BookingSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    date: str
    booking_type: str
    lesson_type: Optional[str] = None
    equipment_type: Optional[str] = None
    group_size: Optional[str] = None
    language: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Routes
@api_router.get("/")
async def root():
    return {"message": "Hero Ski School API"}

@api_router.post("/contact")
async def submit_contact_form(request: ContactRequest):
    try:
        # Save to database
        submission = ContactSubmission(**request.model_dump())
        doc = submission.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        await db.contact_submissions.insert_one(doc)
        
        # Send email notification
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E9AFF;">New Contact Form Submission - Hero Ski School</h2>
            <p><strong>Name:</strong> {request.name}</p>
            <p><strong>Email:</strong> {request.email}</p>
            <p><strong>Message:</strong></p>
            <p style="background: #F1F5F9; padding: 15px; border-left: 4px solid #2E9AFF;">{request.message}</p>
            <p><strong>Language:</strong> {request.language.upper()}</p>
            <p><strong>Submitted at:</strong> {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
        </body>
        </html>
        """
        
        email_params = {
            "from": SENDER_EMAIL,
            "to": [request.email],
            "subject": "Thank you for contacting Hero Ski School",
            "html": html_content
        }
        
        try:
            await asyncio.to_thread(resend.Emails.send, email_params)
        except Exception as email_error:
            logger.error(f"Email sending failed: {str(email_error)}")
            # Continue even if email fails
        
        return {
            "status": "success",
            "message": "Contact form submitted successfully",
            "id": submission.id
        }
    except Exception as e:
        logger.error(f"Contact form submission error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/booking")
async def submit_booking_form(request: BookingRequest):
    try:
        # Save to database
        submission = BookingSubmission(**request.model_dump())
        doc = submission.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        await db.booking_submissions.insert_one(doc)
        
        # Send email confirmation
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E9AFF;">New Booking Request - Hero Ski School</h2>
            <p><strong>Name:</strong> {request.name}</p>
            <p><strong>Email:</strong> {request.email}</p>
            <p><strong>Phone:</strong> {request.phone or 'Not provided'}</p>
            <p><strong>Date:</strong> {request.date}</p>
            <p><strong>Booking Type:</strong> {request.booking_type.title()}</p>
            {f'<p><strong>Lesson Type:</strong> {request.lesson_type.title()}</p>' if request.lesson_type else ''}
            {f'<p><strong>Equipment Type:</strong> {request.equipment_type.title()}</p>' if request.equipment_type else ''}
            {f'<p><strong>Group Size:</strong> {request.group_size}</p>' if request.group_size else ''}
            <p><strong>Language:</strong> {request.language.upper()}</p>
            <p><strong>Submitted at:</strong> {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
            <hr style="margin: 20px 0;">
            <p>We will contact you shortly to confirm your booking!</p>
        </body>
        </html>
        """
        
        email_params = {
            "from": SENDER_EMAIL,
            "to": [request.email],
            "subject": "Booking Confirmation - Hero Ski School",
            "html": html_content
        }
        
        try:
            await asyncio.to_thread(resend.Emails.send, email_params)
        except Exception as email_error:
            logger.error(f"Email sending failed: {str(email_error)}")
            # Continue even if email fails
        
        return {
            "status": "success",
            "message": "Booking submitted successfully",
            "id": submission.id
        }
    except Exception as e:
        logger.error(f"Booking submission error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/contact-submissions", response_model=List[ContactSubmission])
async def get_contact_submissions():
    submissions = await db.contact_submissions.find({}, {"_id": 0}).to_list(1000)
    for sub in submissions:
        if isinstance(sub['timestamp'], str):
            sub['timestamp'] = datetime.fromisoformat(sub['timestamp'])
    return submissions

@api_router.get("/booking-submissions", response_model=List[BookingSubmission])
async def get_booking_submissions():
    submissions = await db.booking_submissions.find({}, {"_id": 0}).to_list(1000)
    for sub in submissions:
        if isinstance(sub['timestamp'], str):
            sub['timestamp'] = datetime.fromisoformat(sub['timestamp'])
    return submissions

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()