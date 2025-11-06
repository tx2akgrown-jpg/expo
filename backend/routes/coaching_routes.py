from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from datetime import datetime
from models import (
    CoachingTip, CoachingTipCreate,
    CoachingWebsite, CoachingWebsiteCreate, 
    ClientQuestion, ClientQuestionCreate
)
from auth import verify_token

router = APIRouter(prefix="/coaching", tags=["coaching"])

def get_database() -> AsyncIOMotorDatabase:
    from server import db
    return db

# Coaching Tips Routes
@router.get("/tips", response_model=List[CoachingTip])
async def get_coaching_tips(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get all coaching tips for the current user"""
    tips = await db.coaching_tips.find({"user_id": user_id}).sort("created_at", -1).to_list(1000)
    return [CoachingTip(**tip) for tip in tips]

@router.post("/tips", response_model=CoachingTip)
async def create_coaching_tip(
    tip_data: CoachingTipCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new coaching tip"""
    tip = CoachingTip(user_id=user_id, **tip_data.dict())
    await db.coaching_tips.insert_one(tip.dict())
    return tip

@router.put("/tips/{tip_id}", response_model=CoachingTip)
async def update_coaching_tip(
    tip_id: str,
    tip_data: CoachingTipCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update a coaching tip"""
    
    # Check if tip exists and belongs to user
    existing_tip = await db.coaching_tips.find_one({"id": tip_id, "user_id": user_id})
    if not existing_tip:
        raise HTTPException(status_code=404, detail="Coaching tip not found")
    
    # Update tip
    update_data = tip_data.dict()
    update_data["updated_at"] = datetime.utcnow()
    
    await db.coaching_tips.update_one(
        {"id": tip_id, "user_id": user_id},
        {"$set": update_data}
    )
    
    # Return updated tip
    updated_tip = await db.coaching_tips.find_one({"id": tip_id, "user_id": user_id})
    return CoachingTip(**updated_tip)

@router.delete("/tips/{tip_id}")
async def delete_coaching_tip(
    tip_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete a coaching tip"""
    result = await db.coaching_tips.delete_one({"id": tip_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Coaching tip not found")
    return {"message": "Coaching tip deleted successfully"}

# Coaching Websites Routes
@router.get("/websites", response_model=List[CoachingWebsite])
async def get_coaching_websites(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get all coaching websites for the current user"""
    websites = await db.coaching_websites.find({"user_id": user_id}).sort("created_at", -1).to_list(1000)
    return [CoachingWebsite(**website) for website in websites]

@router.post("/websites", response_model=CoachingWebsite)
async def create_coaching_website(
    website_data: CoachingWebsiteCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new coaching website"""
    website = CoachingWebsite(user_id=user_id, **website_data.dict())
    await db.coaching_websites.insert_one(website.dict())
    return website

@router.put("/websites/{website_id}", response_model=CoachingWebsite)
async def update_coaching_website(
    website_id: str,
    website_data: CoachingWebsiteCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update a coaching website"""
    
    existing_website = await db.coaching_websites.find_one({"id": website_id, "user_id": user_id})
    if not existing_website:
        raise HTTPException(status_code=404, detail="Coaching website not found")
    
    update_data = website_data.dict()
    update_data["updated_at"] = datetime.utcnow()
    
    await db.coaching_websites.update_one(
        {"id": website_id, "user_id": user_id},
        {"$set": update_data}
    )
    
    updated_website = await db.coaching_websites.find_one({"id": website_id, "user_id": user_id})
    return CoachingWebsite(**updated_website)

@router.delete("/websites/{website_id}")
async def delete_coaching_website(
    website_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete a coaching website"""
    result = await db.coaching_websites.delete_one({"id": website_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Coaching website not found")
    return {"message": "Coaching website deleted successfully"}

# Client Questions Routes
@router.get("/questions", response_model=List[ClientQuestion])
async def get_client_questions(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get all client questions for the current user"""
    questions = await db.client_questions.find({"user_id": user_id}).sort("created_at", -1).to_list(1000)
    return [ClientQuestion(**question) for question in questions]

@router.post("/questions", response_model=ClientQuestion)
async def create_client_question(
    question_data: ClientQuestionCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new client question"""
    question = ClientQuestion(user_id=user_id, **question_data.dict())
    await db.client_questions.insert_one(question.dict())
    return question

@router.put("/questions/{question_id}", response_model=ClientQuestion)
async def update_client_question(
    question_id: str,
    question_data: ClientQuestionCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update a client question"""
    
    existing_question = await db.client_questions.find_one({"id": question_id, "user_id": user_id})
    if not existing_question:
        raise HTTPException(status_code=404, detail="Client question not found")
    
    update_data = question_data.dict()
    update_data["updated_at"] = datetime.utcnow()
    
    await db.client_questions.update_one(
        {"id": question_id, "user_id": user_id},
        {"$set": update_data}
    )
    
    updated_question = await db.client_questions.find_one({"id": question_id, "user_id": user_id})
    return ClientQuestion(**updated_question)

@router.delete("/questions/{question_id}")
async def delete_client_question(
    question_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete a client question"""
    result = await db.client_questions.delete_one({"id": question_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Client question not found")
    return {"message": "Client question deleted successfully"}