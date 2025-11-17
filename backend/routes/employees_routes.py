from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from typing import List
import os
from datetime import datetime

from models import Employee, EmployeeCreate
from auth import get_current_user

router = APIRouter(prefix="/employees", tags=["employees"])

# MongoDB connection
client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Employee])
async def get_employees(current_user: dict = Depends(get_current_user)):
    """Get all employees for the current user"""
    employees = await db.employees.find({"user_id": current_user["id"]}).to_list(1000)
    return [Employee(**employee) for employee in employees]

@router.get("/{employee_id}", response_model=Employee)
async def get_employee(employee_id: str, current_user: dict = Depends(get_current_user)):
    """Get a specific employee by ID"""
    employee = await db.employees.find_one({"id": employee_id, "user_id": current_user["id"]})
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return Employee(**employee)

@router.post("/", response_model=Employee)
async def create_employee(employee_data: EmployeeCreate, current_user: dict = Depends(get_current_user)):
    """Create a new employee"""
    employee_dict = employee_data.dict()
    employee_dict["user_id"] = current_user["id"]
    employee_dict["hire_date"] = datetime.utcnow()
    employee_dict["created_at"] = datetime.utcnow()
    employee_dict["updated_at"] = datetime.utcnow()
    
    employee_obj = Employee(**employee_dict)
    employee_to_save = employee_obj.dict()
    
    await db.employees.insert_one(employee_to_save)
    return employee_obj

@router.put("/{employee_id}", response_model=Employee)
async def update_employee(employee_id: str, employee_data: EmployeeCreate, current_user: dict = Depends(get_current_user)):
    """Update an existing employee"""
    existing_employee = await db.employees.find_one({"id": employee_id, "user_id": current_user["id"]})
    if not existing_employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    
    update_dict = employee_data.dict()
    update_dict["updated_at"] = datetime.utcnow()
    
    await db.employees.update_one(
        {"id": employee_id, "user_id": current_user["id"]},
        {"$set": update_dict}
    )
    
    updated_employee = await db.employees.find_one({"id": employee_id})
    return Employee(**updated_employee)

@router.delete("/{employee_id}")
async def delete_employee(employee_id: str, current_user: dict = Depends(get_current_user)):
    """Delete an employee"""
    result = await db.employees.delete_one({"id": employee_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Employee not found")
    return {"message": "Employee deleted successfully"}
