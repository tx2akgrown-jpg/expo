from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from typing import List
import os
from datetime import datetime

from models import Invoice, InvoiceCreate, InvoiceStatus
from auth import get_current_user

router = APIRouter(prefix="/invoices", tags=["invoices"])

# MongoDB connection
client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Invoice])
async def get_invoices(current_user: dict = Depends(get_current_user)):
    """Get all invoices for the current user"""
    invoices = await db.invoices.find({"user_id": current_user["id"]}).to_list(1000)
    return [Invoice(**invoice) for invoice in invoices]

@router.get("/{invoice_id}", response_model=Invoice)
async def get_invoice(invoice_id: str, current_user: dict = Depends(get_current_user)):
    """Get a specific invoice by ID"""
    invoice = await db.invoices.find_one({"id": invoice_id, "user_id": current_user["id"]})
    if not invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    return Invoice(**invoice)

@router.post("/", response_model=Invoice)
async def create_invoice(invoice_data: InvoiceCreate, current_user: dict = Depends(get_current_user)):
    """Create a new invoice"""
    # Generate invoice number
    invoice_count = await db.invoices.count_documents({"user_id": current_user["id"]})
    invoice_number = f"INV-{invoice_count + 1:04d}"
    
    invoice_dict = invoice_data.dict()
    invoice_dict["user_id"] = current_user["id"]
    invoice_dict["invoice_number"] = invoice_number
    invoice_dict["created_at"] = datetime.utcnow()
    invoice_dict["updated_at"] = datetime.utcnow()
    
    # Convert datetime to ISO string for MongoDB
    if isinstance(invoice_dict.get('due_date'), datetime):
        invoice_dict['due_date'] = invoice_dict['due_date'].isoformat()
    
    invoice_obj = Invoice(**invoice_dict)
    invoice_to_save = invoice_obj.dict()
    
    await db.invoices.insert_one(invoice_to_save)
    return invoice_obj

@router.put("/{invoice_id}", response_model=Invoice)
async def update_invoice(invoice_id: str, invoice_data: InvoiceCreate, current_user: dict = Depends(get_current_user)):
    """Update an existing invoice"""
    existing_invoice = await db.invoices.find_one({"id": invoice_id, "user_id": current_user["id"]})
    if not existing_invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    
    update_dict = invoice_data.dict()
    update_dict["updated_at"] = datetime.utcnow()
    
    # Convert datetime to ISO string for MongoDB
    if isinstance(update_dict.get('due_date'), datetime):
        update_dict['due_date'] = update_dict['due_date'].isoformat()
    
    await db.invoices.update_one(
        {"id": invoice_id, "user_id": current_user["id"]},
        {"$set": update_dict}
    )
    
    updated_invoice = await db.invoices.find_one({"id": invoice_id})
    return Invoice(**updated_invoice)

@router.patch("/{invoice_id}/status", response_model=Invoice)
async def update_invoice_status(
    invoice_id: str, 
    status: InvoiceStatus, 
    paid_date: str = None,
    current_user: dict = Depends(get_current_user)
):
    """Update invoice status (mark as paid, overdue, etc.)"""
    existing_invoice = await db.invoices.find_one({"id": invoice_id, "user_id": current_user["id"]})
    if not existing_invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    
    update_dict = {
        "status": status,
        "updated_at": datetime.utcnow()
    }
    
    if status == InvoiceStatus.PAID and paid_date:
        update_dict["paid_date"] = paid_date
    
    await db.invoices.update_one(
        {"id": invoice_id, "user_id": current_user["id"]},
        {"$set": update_dict}
    )
    
    updated_invoice = await db.invoices.find_one({"id": invoice_id})
    return Invoice(**updated_invoice)

@router.delete("/{invoice_id}")
async def delete_invoice(invoice_id: str, current_user: dict = Depends(get_current_user)):
    """Delete an invoice"""
    result = await db.invoices.delete_one({"id": invoice_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Invoice not found")
    return {"message": "Invoice deleted successfully"}
