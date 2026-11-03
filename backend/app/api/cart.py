from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from typing import List

from app.db.session import get_db
from app.models import CartItem, Product, User, FarmerProfile
from app.schemas import CartItemCreate, CartItemUpdate, CartItemResponse
from app.api.deps import get_current_user

router = APIRouter()


@router.get("", response_model=List[CartItemResponse])
async def get_cart(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(CartItem)
        .options(
            selectinload(CartItem.product)
            .selectinload(Product.category),
            selectinload(CartItem.product)
            .selectinload(Product.farmer)
            .selectinload(FarmerProfile.user)
        )
        .where(CartItem.user_id == current_user.id)
    )
    return result.scalars().all()


@router.post("", response_model=CartItemResponse, status_code=status.HTTP_201_CREATED)
async def add_to_cart(
    item: CartItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Check if product exists and is active
    product_result = await db.execute(
        select(Product).where(Product.id == item.product_id, Product.is_active == True)
    )
    product = product_result.scalar_one_or_none()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if product.stock_quantity < item.quantity:
        raise HTTPException(status_code=400, detail="Insufficient stock")

    # Check if already in cart
    existing_result = await db.execute(
        select(CartItem).where(
            CartItem.user_id == current_user.id,
            CartItem.product_id == item.product_id
        )
    )
    existing = existing_result.scalar_one_or_none()

    if existing:
        existing.quantity += item.quantity
        if existing.quantity > product.stock_quantity:
            raise HTTPException(status_code=400, detail="Insufficient stock")
        await db.commit()
        await db.refresh(existing)
        # Reload with relationships
        result = await db.execute(
            select(CartItem)
            .options(
                selectinload(CartItem.product)
                .selectinload(Product.category),
                selectinload(CartItem.product)
                .selectinload(Product.farmer)
                .selectinload(FarmerProfile.user)
            )
            .where(CartItem.id == existing.id)
        )
        return result.scalar_one()

    # Create new cart item
    cart_item = CartItem(
        user_id=current_user.id,
        product_id=item.product_id,
        quantity=item.quantity
    )
    db.add(cart_item)
    await db.commit()
    await db.refresh(cart_item)

    # Reload with relationships
    result = await db.execute(
        select(CartItem)
        .options(
            selectinload(CartItem.product)
            .selectinload(Product.category),
            selectinload(CartItem.product)
            .selectinload(Product.farmer)
            .selectinload(FarmerProfile.user)
        )
        .where(CartItem.id == cart_item.id)
    )
    return result.scalar_one()


@router.put("/{product_id}", response_model=CartItemResponse)
async def update_cart_item(
    product_id: int,
    item_update: CartItemUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(CartItem)
        .options(
            selectinload(CartItem.product)
            .selectinload(Product.category),
            selectinload(CartItem.product)
            .selectinload(Product.farmer)
            .selectinload(FarmerProfile.user)
        )
        .where(CartItem.user_id == current_user.id, CartItem.product_id == product_id)
    )
    cart_item = result.scalar_one_or_none()
    if not cart_item:
        raise HTTPException(status_code=404, detail="Item not in cart")

    # Check stock
    if cart_item.product.stock_quantity < item_update.quantity:
        raise HTTPException(status_code=400, detail="Insufficient stock")

    cart_item.quantity = item_update.quantity
    await db.commit()
    await db.refresh(cart_item)
    return cart_item


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_from_cart(
    product_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(CartItem).where(
            CartItem.user_id == current_user.id,
            CartItem.product_id == product_id
        )
    )
    cart_item = result.scalar_one_or_none()
    if not cart_item:
        raise HTTPException(status_code=404, detail="Item not in cart")

    await db.delete(cart_item)
    await db.commit()


@router.delete("", status_code=status.HTTP_204_NO_CONTENT)
async def clear_cart(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    await db.execute(
        CartItem.__table__.delete().where(CartItem.user_id == current_user.id)
    )
    await db.commit()