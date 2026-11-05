from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional, List, Any
from datetime import datetime
from decimal import Decimal
from app.models import UserRole, OrderStatus


# User schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: str = Field(..., min_length=2, max_length=255)
    phone: Optional[str] = Field(None, pattern=r'^[6-9]\d{9}$')


class UserCreate(UserBase):
    password: str = Field(..., min_length=8)
    role: str = Field(default=UserRole.BUYER.value)

    @validator('password')
    def validate_password(cls, v):
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one number')
        return v


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=255)
    phone: Optional[str] = Field(None, pattern=r'^[6-9]\d{9}$')
    avatar_url: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=100)
    pincode: Optional[str] = Field(None, pattern=r'^\d{6}$')
    landmark: Optional[str] = Field(None, max_length=255)


class UserResponse(UserBase):
    id: int
    role: str
    is_active: bool
    is_verified: bool
    avatar_url: Optional[str]
    city: Optional[str]
    state: Optional[str]
    pincode: Optional[str]
    landmark: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    token: str
    user: UserResponse


# Farmer Profile schemas
class FarmerProfileBase(BaseModel):
    farm_name: str = Field(..., min_length=2, max_length=255)
    farm_address: str = Field(..., min_length=10)
    farm_size_acres: float = Field(..., gt=0)
    crops: List[str] = []
    certifications: List[str] = []


class FarmerProfileCreate(FarmerProfileBase):
    bank_name: Optional[str] = None
    account_number: Optional[str] = None
    ifsc_code: Optional[str] = Field(None, pattern=r'^[A-Z]{4}0[A-Z0-9]{6}$')
    pan_number: Optional[str] = Field(None, pattern=r'^[A-Z]{5}[0-9]{4}[A-Z]{1}$')
    gst_number: Optional[str] = None


class FarmerRegistrationRequest(BaseModel):
    user_data: UserCreate
    farmer_data: FarmerProfileCreate


class FarmerProfileUpdate(FarmerProfileBase):
    bank_name: Optional[str] = None
    account_number: Optional[str] = None
    ifsc_code: Optional[str] = Field(None, pattern=r'^[A-Z]{4}0[A-Z0-9]{6}$')
    pan_number: Optional[str] = Field(None, pattern=r'^[A-Z]{5}[0-9]{4}[A-Z]{1}$')
    gst_number: Optional[str] = None


class FarmerProfileResponse(FarmerProfileBase):
    id: int
    user_id: int
    bank_name: Optional[str]
    account_number: Optional[str]
    ifsc_code: Optional[str]
    pan_number: Optional[str]
    gst_number: Optional[str]
    is_verified: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Address schemas
class AddressBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    phone: str = Field(..., pattern=r'^[6-9]\d{9}$')
    address_line: str = Field(..., min_length=10)
    city: str = Field(..., min_length=2, max_length=100)
    state: str = Field(..., min_length=2, max_length=100)
    pincode: str = Field(..., pattern=r'^\d{6}$')
    is_default: bool = False


class AddressCreate(AddressBase):
    pass


class AddressUpdate(AddressBase):
    pass


class AddressResponse(AddressBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Category schemas
class CategoryBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    slug: str = Field(..., min_length=2, max_length=100)
    description: Optional[str] = None
    image_url: Optional[str] = None
    sort_order: int = 0


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(CategoryBase):
    name: Optional[str] = None
    slug: Optional[str] = None


class CategoryResponse(CategoryBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Product schemas
class ProductBase(BaseModel):
    category_id: int
    name: str = Field(..., min_length=2, max_length=255)
    slug: str = Field(..., min_length=2, max_length=255)
    description: Optional[str] = None
    short_description: Optional[str] = Field(None, max_length=500)
    price: float = Field(..., gt=0)
    original_price: Optional[float] = None
    unit: str = Field(..., min_length=1, max_length=50)
    stock_quantity: int = Field(0, ge=0)
    min_order_quantity: int = Field(1, ge=1)
    is_organic: bool = False
    is_featured: bool = False
    images: List[str] = []
    tags: List[str] = []
    harvest_date: Optional[datetime] = None
    expiry_date: Optional[datetime] = None


class ProductCreate(ProductBase):
    pass


class ProductUpdate(ProductBase):
    category_id: Optional[int] = None
    name: Optional[str] = None
    slug: Optional[str] = None
    price: Optional[float] = None
    is_active: Optional[bool] = None


class ProductResponse(ProductBase):
    id: int
    farmer_id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime]
    category: Optional[CategoryResponse] = None
    farmer: Optional[FarmerProfileResponse] = None

    class Config:
        from_attributes = True


# Cart schemas
class CartItemBase(BaseModel):
    product_id: int
    quantity: int = Field(1, ge=1)


class CartItemCreate(CartItemBase):
    pass


class CartItemUpdate(BaseModel):
    quantity: int = Field(1, ge=1)


class CartItemResponse(CartItemBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime]
    product: ProductResponse

    class Config:
        from_attributes = True


# Order schemas
class OrderItemBase(BaseModel):
    product_id: int
    quantity: int = Field(1, ge=1)
    unit_price: float = Field(..., gt=0)
    product_name: str
    product_unit: str
    farmer_name: Optional[str] = None


class OrderItemCreate(OrderItemBase):
    pass


class OrderItemResponse(OrderItemBase):
    id: int
    order_id: int
    total_price: float
    created_at: datetime

    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    shipping_address: dict
    billing_address: Optional[dict] = None
    notes: Optional[str] = None


class OrderCreate(OrderBase):
    items: List[OrderItemCreate] = Field(..., min_items=1)
    payment_method: Optional[str] = None


class OrderUpdate(BaseModel):
    status: Optional[str] = None
    payment_status: Optional[str] = None
    payment_id: Optional[str] = None
    notes: Optional[str] = None


class OrderResponse(OrderBase):
    id: int
    user_id: int
    order_number: str
    status: str
    subtotal: float
    delivery_fee: float
    discount: float
    total: float
    payment_method: Optional[str]
    payment_status: str
    payment_id: Optional[str]
    created_at: datetime
    updated_at: Optional[datetime]
    delivered_at: Optional[datetime]
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True


# Pagination
class PaginatedResponse(BaseModel):
    items: List[Any]
    total: int
    page: int
    size: int
    pages: int


# Demand Forecasting schemas
class DemandForecastRequest(BaseModel):
    commodity: str = Field(..., min_length=1, max_length=100)
    market: str = Field(..., min_length=1, max_length=255)
    district: str = Field(..., min_length=1, max_length=100)
    state: str = Field(..., min_length=1, max_length=100)
    variety: str = Field(..., min_length=1, max_length=100)
    grade: str = Field(..., min_length=1, max_length=50)
    forecast_date: str = Field(..., pattern=r'^\d{4}-\d{2}-\d{2}$')
    horizons: List[int] = Field(default=[1, 7, 14, 30], description="Forecast horizons in days")


class DemandForecastResponse(BaseModel):
    model_config = {"protected_namespaces": ()}
    
    commodity: str
    market: str
    district: str
    state: str
    variety: str
    grade: str
    forecast_date: str
    predictions: dict
    model_version: str = "1.0.0"


class DemandForecastHistoryRequest(BaseModel):
    commodity: str = Field(..., min_length=1, max_length=100)
    market: str = Field(..., min_length=1, max_length=255)
    days: int = Field(default=30, ge=1, le=365)


class DemandForecastHistoryResponse(BaseModel):
    commodity: str
    market: str
    history: List[dict]