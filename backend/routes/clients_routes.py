from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from datetime import datetime
from models import Client, ClientCreate
from auth import verify_token

router = APIRouter(prefix="/clients", tags=["clients"])

def get_database() -> AsyncIOMotorDatabase:
    from server import db
    return db

@router.get("/", response_model=List[Client])
async def get_clients(
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get all clients for the current user"""
    clients = await db.clients.find({"user_id": user_id}).sort("created_at", -1).to_list(1000)
    return [Client(**client) for client in clients]

@router.post("/", response_model=Client)
async def create_client(
    client_data: ClientCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new client"""
    client = Client(user_id=user_id, **client_data.dict())
    await db.clients.insert_one(client.dict())
    return client

@router.get("/{client_id}", response_model=Client)
async def get_client(
    client_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get a specific client"""
    client_doc = await db.clients.find_one({"id": client_id, "user_id": user_id})
    if not client_doc:
        raise HTTPException(status_code=404, detail="Client not found")
    return Client(**client_doc)

@router.put("/{client_id}", response_model=Client)
async def update_client(
    client_id: str,
    client_data: ClientCreate,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Update a client"""
    existing_client = await db.clients.find_one({"id": client_id, "user_id": user_id})
    if not existing_client:
        raise HTTPException(status_code=404, detail="Client not found")
    
    update_data = client_data.dict()
    update_data["updated_at"] = Client().updated_at
    
    await db.clients.update_one(
        {"id": client_id, "user_id": user_id},
        {"$set": update_data}
    )
    
    updated_client = await db.clients.find_one({"id": client_id, "user_id": user_id})
    return Client(**updated_client)

@router.delete("/{client_id}")
async def delete_client(
    client_id: str,
    user_id: str = Depends(verify_token),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete a client"""
    result = await db.clients.delete_one({"id": client_id, "user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Client not found")
    return {"message": "Client deleted successfully"}