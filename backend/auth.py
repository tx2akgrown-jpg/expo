from datetime import datetime, timedelta
from typing import Optional
from fastapi import HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import hashlib
import secrets
from jose import JWTError, jwt
import os
from models import User, UserCreate, UserLogin, UserResponse, SubscriptionType

# Security configuration
SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise ValueError("SECRET_KEY environment variable must be set for production deployment")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30 * 24 * 60  # 30 days

security = HTTPBearer()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plain password against its hash"""
    # Split salt and hash
    salt, stored_hash = hashed_password.split(':')
    # Hash the provided password with the same salt
    password_hash = hashlib.pbkdf2_hmac('sha256', 
                                       plain_password.encode('utf-8'), 
                                       salt.encode('utf-8'), 
                                       100000)
    return secrets.compare_digest(password_hash.hex(), stored_hash)

def get_password_hash(password: str) -> str:
    """Hash a password"""
    # Generate a random salt
    salt = secrets.token_hex(16)
    # Hash the password
    password_hash = hashlib.pbkdf2_hmac('sha256', 
                                       password.encode('utf-8'), 
                                       salt.encode('utf-8'), 
                                       100000)
    return f"{salt}:{password_hash.hex()}"

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create a JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    """Verify JWT token and return user_id"""
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Could not validate credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return user_id
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

def generate_invoice_number(user_id: str, count: int) -> str:
    """Generate unique invoice number"""
    # Take first 4 chars of user_id and add sequential number
    prefix = user_id[:4].upper()
    return f"INV-{prefix}-{count + 1:04d}"

def create_trial_user(user_data: UserCreate) -> User:
    """Create a new user with 14-day trial"""
    trial_end = datetime.utcnow() + timedelta(days=14)
    
    user = User(
        name=user_data.name,
        email=user_data.email,
        password=get_password_hash(user_data.password),
        business_name=user_data.business_name,
        subscription=SubscriptionType.FREE_TRIAL,
        trial_ends_at=trial_end
    )
    
    return user

def user_to_response(user: User) -> UserResponse:
    """Convert User model to UserResponse"""
    return UserResponse(
        id=user.id,
        name=user.name,
        email=user.email,
        business_name=user.business_name,
        subscription=user.subscription,
        trial_ends_at=user.trial_ends_at,
        joined_at=user.joined_at
    )

async def get_current_user(user_id: str = Depends(verify_token)) -> dict:
    """Get current user as dependency for route protection"""
    from motor.motor_asyncio import AsyncIOMotorClient
    import os
    
    # MongoDB connection
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    user_doc = await db.users.find_one({"id": user_id})
    if not user_doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user_doc