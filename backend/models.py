from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid
from enum import Enum

# Enums for better type safety
class SubscriptionType(str, Enum):
    FREE_TRIAL = "free_trial"
    BRONZE = "bronze"
    SILVER = "silver"
    GOLD = "gold"
    PLATINUM = "platinum"

class EstimateStatus(str, Enum):
    PENDING = "pending"
    ACCEPTED = "accepted" 
    REJECTED = "rejected"

class InvoiceStatus(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    OVERDUE = "overdue"

class JobStatus(str, Enum):
    SCHEDULED = "scheduled"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class EmployeeRole(str, Enum):
    OWNER = "owner"
    SUPERVISOR = "supervisor"
    CLEANER = "cleaner"

class ImportanceLevel(str, Enum):
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"

# Base Models
class BaseDocument(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# User Models
class User(BaseDocument):
    name: str
    email: EmailStr
    password: str  # Will be hashed
    business_name: str
    subscription: SubscriptionType = SubscriptionType.FREE_TRIAL
    trial_ends_at: Optional[datetime] = None
    joined_at: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    business_name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    business_name: str
    subscription: SubscriptionType
    trial_ends_at: Optional[datetime]
    joined_at: datetime

# Coaching Models
class CoachingTip(BaseDocument):
    user_id: str
    title: str
    category: str  # pricing, estimation, negotiation, tools
    type: str      # method, strategy, tool, lesson
    content: str

class CoachingTipCreate(BaseModel):
    title: str
    category: str
    type: str
    content: str

class CoachingWebsite(BaseDocument):
    user_id: str
    name: str
    url: str
    description: str
    category: str

class CoachingWebsiteCreate(BaseModel):
    name: str
    url: str
    description: str
    category: str

class ClientQuestion(BaseDocument):
    user_id: str
    question: str
    category: str
    importance: ImportanceLevel
    note: Optional[str] = ""

class ClientQuestionCreate(BaseModel):
    question: str
    category: str
    importance: ImportanceLevel
    note: Optional[str] = ""

# Client Models
class RateType(str, Enum):
    HOURLY = "hourly"
    SQ_FT = "sq_ft"

class Client(BaseDocument):
    user_id: str
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    address: str
    frequency: str  # Weekly, Bi-weekly, Monthly
    rate_type: RateType = RateType.HOURLY  # How to charge: hourly or sq_ft
    rate: float
    next_clean: Optional[datetime] = None

class ClientCreate(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    address: str
    frequency: str
    rate_type: RateType = RateType.HOURLY
    rate: float
    next_clean: Optional[datetime] = None

# Estimate Models
class Estimate(BaseDocument):
    user_id: str
    client_name: str
    address: str
    services: List[str]
    rate_type: RateType = RateType.HOURLY  # How to price: hourly or sq_ft
    estimated_hours: float  # For hourly: hours needed, For sq_ft: square footage
    rate: float  # Hourly rate or price per sq ft
    estimated_cost: float
    status: EstimateStatus = EstimateStatus.PENDING
    valid_until: datetime

class EstimateCreate(BaseModel):
    client_name: str
    address: str
    services: List[str]
    rate_type: RateType = RateType.HOURLY
    estimated_hours: float
    rate: float
    estimated_cost: float
    valid_until: datetime

# Invoice Models
class Invoice(BaseDocument):
    user_id: str
    invoice_number: str
    client_name: str
    amount: float
    status: InvoiceStatus = InvoiceStatus.PENDING
    due_date: datetime
    paid_date: Optional[datetime] = None
    services: List[str]
    payment_method: str  # auto_payment, manual

class InvoiceCreate(BaseModel):
    client_name: str
    amount: float
    due_date: datetime
    services: List[str]
    payment_method: str

# Schedule Models
class ScheduledJob(BaseDocument):
    user_id: str
    client_name: str
    address: str
    date: datetime
    time: str
    duration: int  # in hours
    assigned_employee: str
    services: List[str]
    status: JobStatus = JobStatus.SCHEDULED

class ScheduledJobCreate(BaseModel):
    client_name: str
    address: str
    date: datetime
    time: str
    duration: int
    assigned_employee: str
    services: List[str]

# Employee Models
class Employee(BaseDocument):
    user_id: str
    name: str
    email: EmailStr
    role: EmployeeRole
    permissions: List[str]
    hourly_rate: float
    phone: str
    hire_date: datetime
    status: str = "active"

class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    role: EmployeeRole
    permissions: List[str]
    hourly_rate: float
    phone: str

# Tip Models (Client Gratuities)
class Tip(BaseDocument):
    user_id: str
    client_name: str
    employee_name: str
    amount: float
    date: datetime = Field(default_factory=datetime.utcnow)
    note: Optional[str] = ""

class TipCreate(BaseModel):
    client_name: str
    employee_name: str
    amount: float
    note: Optional[str] = ""

# Goal Models
class Goal(BaseDocument):
    user_id: str
    title: str
    target: float
    current: float = 0.0
    deadline: datetime
    category: str  # Revenue, Clients, Jobs

class GoalCreate(BaseModel):
    title: str
    target: float
    deadline: datetime
    category: str