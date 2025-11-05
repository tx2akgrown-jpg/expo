from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from models import UserCreate, UserLogin, UserResponse, User
from auth import (
    verify_password, 
    create_access_token, 
    create_trial_user, 
    user_to_response,
    verify_token
)
import os

router = APIRouter(prefix="/auth", tags=["authentication"])

# Get database dependency
def get_database() -> AsyncIOMotorDatabase:
    from server import db
    return db

@router.post("/signup", response_model=dict)
async def signup(
    user_data: UserCreate,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Register a new user with 14-day free trial"""
    
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new user with trial
    user = create_trial_user(user_data)
    
    # Save to database
    await db.users.insert_one(user.dict())
    
    # Create access token
    access_token = create_access_token(data={"sub": user.id})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_to_response(user)
    }

@router.post("/signin", response_model=dict)
async def signin(
    login_data: UserLogin,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Authenticate user and return access token"""
    
    # Find user by email
    user_doc = await db.users.find_one({"email": login_data.email})
    if not user_doc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    user = User(**user_doc)
    
    # Verify password
    if not verify_password(login_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": user.id})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_to_response(user)
    }

@router.get("/me", response_model=UserResponse)
async def get_current_user(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get current user information"""
    
    user_doc = await db.users.find_one({"id": user_id})
    if not user_doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    user = User(**user_doc)
    return user_to_response(user)

@router.post("/logout")
async def logout():
    """Logout user (client should remove token)"""
    return {"message": "Successfully logged out"}