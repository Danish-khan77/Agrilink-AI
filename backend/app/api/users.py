from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from typing import List

from app.db.session import get_db
from app.models import User, Address, Order, FarmerProfile
from app.schemas import AddressCreate, AddressUpdate, AddressResponse, UserResponse, UserUpdate, OrderResponse, FarmerProfileUpdate, FarmerProfileResponse
from app.api.deps import get_current_user

router = APIRouter()


@router.get("/profile", response_model=UserResponse)
async def get_profile(current_user: User = Depends(get_current_user)):
    return UserResponse.from_orm(current_user)


@router.put("/profile", response_model=UserResponse)
async def update_profile(
    user_update: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    from app.schemas import UserUpdate
    update_data = user_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(current_user, field, value)

    await db.commit()
    await db.refresh(current_user)
    return UserResponse.from_orm(current_user)


@router.get("/addresses", response_model=List[AddressResponse])
async def get_addresses(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Address)
        .where(Address.user_id == current_user.id)
        .order_by(Address.is_default.desc(), Address.created_at.desc())
    )
    return result.scalars().all()


@router.post("/addresses", response_model=AddressResponse, status_code=status.HTTP_201_CREATED)
async def add_address(
    address: AddressCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # If this is the first address or is_default, make it default
    count_result = await db.execute(
        select(func.count(Address.id)).where(Address.user_id == current_user.id)
    )
    count = count_result.scalar()

    is_default = address.is_default or count == 0

    # If setting as default, unset other defaults
    if is_default:
        await db.execute(
            Address.__table__.update()
            .where(Address.user_id == current_user.id, Address.is_default == True)
            .values(is_default=False)
        )

    db_address = Address(
        user_id=current_user.id,
        **address.dict(),
        is_default=is_default
    )
    db.add(db_address)
    await db.commit()
    await db.refresh(db_address)
    return db_address


@router.put("/addresses/{address_id}", response_model=AddressResponse)
async def update_address(
    address_id: int,
    address_update: AddressUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Address).where(Address.id == address_id, Address.user_id == current_user.id)
    )
    address = result.scalar_one_or_none()
    if not address:
        raise HTTPException(status_code=404, detail="Address not found")

    # If setting as default, unset other defaults
    if address_update.is_default:
        await db.execute(
            Address.__table__.update()
            .where(Address.user_id == current_user.id, Address.is_default == True)
            .values(is_default=False)
        )

    update_data = address_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(address, field, value)

    await db.commit()
    await db.refresh(address)
    return address


@router.delete("/addresses/{address_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_address(
    address_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Address).where(Address.id == address_id, Address.user_id == current_user.id)
    )
    address = result.scalar_one_or_none()
    if not address:
        raise HTTPException(status_code=404, detail="Address not found")

    was_default = address.is_default
    await db.delete(address)
    await db.commit()

    # If deleted was default, make the latest address default
    if was_default:
        latest_result = await db.execute(
            select(Address)
            .where(Address.user_id == current_user.id)
            .order_by(Address.created_at.desc())
            .limit(1)
        )
        latest = latest_result.scalar_one_or_none()
        if latest:
            latest.is_default = True
            await db.commit()


@router.get("/orders", response_model=List[OrderResponse])
async def get_user_orders(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
    page: int = 1,
    size: int = 20
):
    from app.api.orders import get_orders
    return await get_orders(db, current_user, page, size)


# Farmer Profile endpoints
@router.get("/farmer/profile", response_model=FarmerProfileResponse)
async def get_farmer_profile(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "farmer":
        raise HTTPException(status_code=403, detail="Only farmers can access this endpoint")
    
    result = await db.execute(
        select(FarmerProfile).where(FarmerProfile.user_id == current_user.id)
    )
    farmer_profile = result.scalar_one_or_none()
    
    if not farmer_profile:
        raise HTTPException(status_code=404, detail="Farmer profile not found")
    
    return FarmerProfileResponse.from_orm(farmer_profile)


@router.put("/farmer/profile", response_model=FarmerProfileResponse)
async def update_farmer_profile(
    profile_update: FarmerProfileUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "farmer":
        raise HTTPException(status_code=403, detail="Only farmers can access this endpoint")
    
    result = await db.execute(
        select(FarmerProfile).where(FarmerProfile.user_id == current_user.id)
    )
    farmer_profile = result.scalar_one_or_none()
    
    if not farmer_profile:
        raise HTTPException(status_code=404, detail="Farmer profile not found")
    
    update_data = profile_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(farmer_profile, field, value)
    
    await db.commit()
    await db.refresh(farmer_profile)
    return FarmerProfileResponse.from_orm(farmer_profile)