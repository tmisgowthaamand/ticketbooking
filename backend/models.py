from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    userId: str = Field(default_factory=lambda: f"user_{str(uuid.uuid4())[:8]}")
    name: str
    email: str
    phone: str
    stats: Dict[str, int] = Field(default_factory=lambda: {"totalTrips": 0, "totalSpent": 0, "totalSaved": 0})
    preferences: Dict[str, Any] = Field(default_factory=lambda: {"notifications": True, "language": "English"})
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

class RouteStep(BaseModel):
    mode: str
    from_location: str = Field(alias='from')
    to_location: str = Field(alias='to')
    duration: str
    fare: int
    route: Optional[str] = None
    line: Optional[str] = None

    class Config:
        populate_by_name = True

class Route(BaseModel):
    id: int
    modes: List[str]
    duration: str
    fare: int
    steps: List[RouteStep]
    recommended: bool = False

class Ticket(BaseModel):
    id: str = Field(default_factory=lambda: f"TKT{datetime.now().strftime('%Y%m%d')}_{str(uuid.uuid4())[:6].upper()}")
    userId: str
    date: str
    time: str
    from_location: str = Field(alias='from')
    to_location: str = Field(alias='to')
    mode: str
    fare: int
    status: str = "active"
    qrCode: str = Field(default_factory=lambda: str(uuid.uuid4()))
    routeDetails: Optional[Dict[str, Any]] = None
    paymentMethod: str = "upi"
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True

class TicketCreate(BaseModel):
    userId: str
    from_location: str = Field(alias='from')
    to_location: str = Field(alias='to')
    mode: str
    fare: int
    date: str
    time: str
    paymentMethod: str = "upi"
    routeDetails: Optional[Dict[str, Any]] = None

    class Config:
        populate_by_name = True

class SmartServicePayment(BaseModel):
    id: str = Field(default_factory=lambda: f"PAY_{datetime.now().strftime('%Y%m%d')}_{str(uuid.uuid4())[:6].upper()}")
    userId: str
    serviceType: str
    serviceName: str
    billNumber: str
    amount: int
    paymentMethod: str
    status: str = "paid"
    transactionId: str = Field(default_factory=lambda: f"TXN_{str(uuid.uuid4())[:8].upper()}")
    date: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class SmartServicePaymentCreate(BaseModel):
    userId: str
    serviceType: str
    serviceName: str
    billNumber: str
    amount: int
    paymentMethod: str

class UserCreate(BaseModel):
    name: str
    email: str
    phone: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None