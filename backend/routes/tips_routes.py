from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from datetime import datetime
from models import Tip, TipCreate
from auth import verify_token

router = APIRouter(prefix="/tips", tags=["tips"])

def get_database() -> AsyncIOMotorDatabase:
    from server import db
    return db

@router.get("/", response_model=List[Tip])
async def get_tips(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get all tip records for the current user"""
    tips = await db.tips.find({"user_id": user_id}).sort("date", -1).to_list(1000)
    return [Tip(**tip) for tip in tips]

@router.post("/", response_model=Tip)
async def create_tip(
    tip_data: TipCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Record a new tip"""
    tip = Tip(user_id=user_id, **tip_data.dict())
    await db.tips.insert_one(tip.dict())
    return tip

@router.get("/{tip_id}", response_model=Tip)
async def get_tip(
    tip_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get a specific tip record"""
    tip_doc = await db.tips.find_one({"id": tip_id, "user_id": user_id})
    if not tip_doc:
        raise HTTPException(status_code=404, detail="Tip record not found")
    return Tip(**tip_doc)

@router.put("/{tip_id}", response_model=Tip)
async def update_tip(
    tip_id: str,
    tip_data: TipCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update a tip record"""
    existing_tip = await db.tips.find_one({"id": tip_id, "user_id": user_id})
    if not existing_tip:
        raise HTTPException(status_code=404, detail="Tip record not found")
    
    update_data = tip_data.dict()
    update_data["updated_at"] = datetime.utcnow()
    
    await db.tips.update_one(
        {"id": tip_id, "user_id": user_id},
        {"$set": update_data}
    )
    
    updated_tip = await db.tips.find_one({"id": tip_id, "user_id": user_id})
    return Tip(**updated_tip)

@router.delete("/{tip_id}")
async def delete_tip(
    tip_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete a tip record"""
    result = await db.tips.delete_one({"id": tip_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Tip record not found")
    return {"message": "Tip record deleted successfully"}

@router.get("/stats/summary")
async def get_tip_stats(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get tip statistics summary"""
    tips = await db.tips.find({"user_id": user_id}).to_list(1000)
    
    if not tips:
        return {
            "total_tips": 0,
            "total_amount": 0.0,
            "average_tip": 0.0,
            "top_employee": None
        }
    
    total_amount = sum(tip["amount"] for tip in tips)
    average_tip = total_amount / len(tips)
    
    # Find top employee by tips received
    employee_totals = {}
    for tip in tips:
        employee = tip["employee_name"]
        employee_totals[employee] = employee_totals.get(employee, 0) + tip["amount"]
    
    top_employee = max(employee_totals.items(), key=lambda x: x[1]) if employee_totals else None
    
    return {
        "total_tips": len(tips),
        "total_amount": total_amount,
        "average_tip": average_tip,
        "top_employee": {"name": top_employee[0], "amount": top_employee[1]} if top_employee else None
    }