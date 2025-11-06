from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from datetime import datetime
from models import Estimate, EstimateCreate
from auth import verify_token

router = APIRouter(prefix="/estimates", tags=["estimates"])

def get_database() -> AsyncIOMotorDatabase:
    from server import db
    return db

@router.get("/", response_model=List[Estimate])
async def get_estimates(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get all estimates for the current user"""
    estimates = await db.estimates.find({"user_id": user_id}).sort("created_at", -1).to_list(1000)
    return [Estimate(**estimate) for estimate in estimates]

@router.post("/", response_model=Estimate)
async def create_estimate(
    estimate_data: EstimateCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new estimate"""
    estimate = Estimate(user_id=user_id, **estimate_data.dict())
    await db.estimates.insert_one(estimate.dict())
    return estimate

@router.get("/{estimate_id}", response_model=Estimate)
async def get_estimate(
    estimate_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get a specific estimate"""
    estimate_doc = await db.estimates.find_one({"id": estimate_id, "user_id": user_id})
    if not estimate_doc:
        raise HTTPException(status_code=404, detail="Estimate not found")
    return Estimate(**estimate_doc)

@router.put("/{estimate_id}", response_model=Estimate)
async def update_estimate(
    estimate_id: str,
    estimate_data: EstimateCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update an estimate"""
    existing_estimate = await db.estimates.find_one({"id": estimate_id, "user_id": user_id})
    if not existing_estimate:
        raise HTTPException(status_code=404, detail="Estimate not found")
    
    update_data = estimate_data.dict()
    update_data["updated_at"] = Estimate().updated_at
    
    await db.estimates.update_one(
        {"id": estimate_id, "user_id": user_id},
        {"$set": update_data}
    )
    
    updated_estimate = await db.estimates.find_one({"id": estimate_id, "user_id": user_id})
    return Estimate(**updated_estimate)

@router.delete("/{estimate_id}")
async def delete_estimate(
    estimate_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete an estimate"""
    result = await db.estimates.delete_one({"id": estimate_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Estimate not found")
    return {"message": "Estimate deleted successfully"}