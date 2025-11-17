from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from typing import List
import os
from datetime import datetime

from models import ScheduledJob, ScheduledJobCreate, JobStatus
from auth import get_current_user

router = APIRouter(prefix="/schedule", tags=["schedule"])

# MongoDB connection
client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[ScheduledJob])
async def get_scheduled_jobs(current_user: dict = Depends(get_current_user)):
    """Get all scheduled jobs for the current user"""
    jobs = await db.scheduled_jobs.find({"user_id": current_user["id"]}).to_list(1000)
    return [ScheduledJob(**job) for job in jobs]

@router.get("/{job_id}", response_model=ScheduledJob)
async def get_scheduled_job(job_id: str, current_user: dict = Depends(get_current_user)):
    """Get a specific scheduled job by ID"""
    job = await db.scheduled_jobs.find_one({"id": job_id, "user_id": current_user["id"]})
    if not job:
        raise HTTPException(status_code=404, detail="Scheduled job not found")
    return ScheduledJob(**job)

@router.post("/", response_model=ScheduledJob)
async def create_scheduled_job(job_data: ScheduledJobCreate, current_user: dict = Depends(get_current_user)):
    """Create a new scheduled job"""
    job_dict = job_data.dict()
    job_dict["user_id"] = current_user["id"]
    job_dict["created_at"] = datetime.utcnow()
    job_dict["updated_at"] = datetime.utcnow()
    
    # Convert datetime to ISO string for MongoDB
    if isinstance(job_dict.get('date'), datetime):
        job_dict['date'] = job_dict['date'].isoformat()
    
    job_obj = ScheduledJob(**job_dict)
    job_to_save = job_obj.dict()
    
    await db.scheduled_jobs.insert_one(job_to_save)
    return job_obj

@router.put("/{job_id}", response_model=ScheduledJob)
async def update_scheduled_job(job_id: str, job_data: ScheduledJobCreate, current_user: dict = Depends(get_current_user)):
    """Update an existing scheduled job"""
    existing_job = await db.scheduled_jobs.find_one({"id": job_id, "user_id": current_user["id"]})
    if not existing_job:
        raise HTTPException(status_code=404, detail="Scheduled job not found")
    
    update_dict = job_data.dict()
    update_dict["updated_at"] = datetime.utcnow()
    
    # Convert datetime to ISO string for MongoDB
    if isinstance(update_dict.get('date'), datetime):
        update_dict['date'] = update_dict['date'].isoformat()
    
    await db.scheduled_jobs.update_one(
        {"id": job_id, "user_id": current_user["id"]},
        {"$set": update_dict}
    )
    
    updated_job = await db.scheduled_jobs.find_one({"id": job_id})
    return ScheduledJob(**updated_job)

@router.patch("/{job_id}/status", response_model=ScheduledJob)
async def update_job_status(
    job_id: str, 
    status: JobStatus, 
    current_user: dict = Depends(get_current_user)
):
    """Update job status (scheduled, in_progress, completed, cancelled)"""
    existing_job = await db.scheduled_jobs.find_one({"id": job_id, "user_id": current_user["id"]})
    if not existing_job:
        raise HTTPException(status_code=404, detail="Scheduled job not found")
    
    update_dict = {
        "status": status,
        "updated_at": datetime.utcnow()
    }
    
    await db.scheduled_jobs.update_one(
        {"id": job_id, "user_id": current_user["id"]},
        {"$set": update_dict}
    )
    
    updated_job = await db.scheduled_jobs.find_one({"id": job_id})
    return ScheduledJob(**updated_job)

@router.delete("/{job_id}")
async def delete_scheduled_job(job_id: str, current_user: dict = Depends(get_current_user)):
    """Delete a scheduled job"""
    result = await db.scheduled_jobs.delete_one({"id": job_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Scheduled job not found")
    return {"message": "Scheduled job deleted successfully"}
