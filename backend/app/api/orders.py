import uuid
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from typing import List
from decimal import Decimal

from app.db.session import get_db
from app.models import Order, OrderItem, CartItem, Product, User, Address, OrderStatus
from app.schemas import OrderCreate, OrderUpdate, OrderResponse, OrderItemCreate
from app.api.deps import get_current_user, require_admin

router = APIRouter()


def generate_order_number() -> str:
    return f"AL{uuid.uuid4().hex[:10].upper()}"


@router.get("", response_model=List[OrderResponse])
async def get_orders(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
    page: int = 1,
    size: int = 20
):
    query = select(Order).options(
        selectinload(Order.items).selectinload(OrderItem.product)
    ).where(Order.user_id == current_user.id).order_by(Order.created_at.desc())

    query = query.offset((page - 1) * size).limit(size)
    result = await db.execute(query)
    return result.scalars().all()


@router.post("", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    order_data: OrderCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Get cart items if no items provided
    if not order_data.items:
        cart_result = await db.execute(
            select(CartItem)
            .options(selectinload(CartItem.product))
            .where(CartItem.user_id == current_user.id)
        )
        cart_items = cart_result.scalars().all()
        if not cart_items:
            raise HTTPException(status_code=400, detail="Cart is empty")

        order_items = []
        for cart_item in cart_items:
            if not cart_item.product.is_active:
                raise HTTPException(status_code=400, detail=f"Product {cart_item.product.name} is no longer available")
            if cart_item.product.stock_quantity < cart_item.quantity:
                raise HTTPException(status_code=400, detail=f"Insufficient stock for {cart_item.product.name}")

            order_items.append(OrderItemCreate(
                product_id=cart_item.product.id,
                quantity=cart_item.quantity,
                unit_price=cart_item.product.price,
                product_name=cart_item.product.name,
                product_unit=cart_item.product.unit,
                farmer_name=cart_item.product.farmer.user.full_name if cart_item.product.farmer else None
            ))
    else:
        order_items = order_data.items

    # Calculate totals
    subtotal = sum(item.unit_price * item.quantity for item in order_items)
    delivery_fee = Decimal("0") if subtotal >= 500 else Decimal("50")
    total = subtotal + delivery_fee

    # Get shipping address
    if not order_data.shipping_address:
        address_result = await db.execute(
            select(Address).where(Address.user_id == current_user.id, Address.is_default == True)
        )
        default_address = address_result.scalar_one_or_none()
        if not default_address:
            raise HTTPException(status_code=400, detail="No shipping address provided")
        order_data.shipping_address = {
            "name": default_address.name,
            "phone": default_address.phone,
            "address": default_address.address_line,
            "city": default_address.city,
            "state": default_address.state,
            "pincode": default_address.pincode
        }

    # Create order
    order = Order(
        user_id=current_user.id,
        order_number=generate_order_number(),
        subtotal=subtotal,
        delivery_fee=delivery_fee,
        total=total,
        shipping_address=order_data.shipping_address,
        billing_address=order_data.billing_address,
        payment_method=order_data.payment_method,
        notes=order_data.notes,
        status=OrderStatus.PENDING,
        payment_status="pending"
    )
    db.add(order)
    await db.flush()

    # Create order items
    for item_data in order_items:
        order_item = OrderItem(
            order_id=order.id,
            **item_data.dict()
        )
        db.add(order_item)

        # Reduce stock
        product_result = await db.execute(select(Product).where(Product.id == item_data.product_id))
        product = product_result.scalar_one_or_none()
        if product:
            product.stock_quantity -= item_data.quantity

    # Clear cart if order was from cart
    if not order_data.items:
        await db.execute(
            CartItem.__table__.delete().where(CartItem.user_id == current_user.id)
        )

    await db.commit()
    await db.refresh(order)

    # Reload with relationships
    result = await db.execute(
        select(Order)
        .options(selectinload(Order.items).selectinload(OrderItem.product))
        .where(Order.id == order.id)
    )
    return result.scalar_one()


@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Order)
        .options(selectinload(Order.items).selectinload(OrderItem.product))
        .where(Order.id == order_id, Order.user_id == current_user.id)
    )
    order = result.scalar_one_or_none()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


@router.put("/{order_id}", response_model=OrderResponse)
async def update_order(
    order_id: int,
    order_update: OrderUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    result = await db.execute(
        select(Order).where(Order.id == order_id)
    )
    order = result.scalar_one_or_none()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    update_data = order_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(order, field, value)

    if order_update.status == OrderStatus.DELIVERED and not order.delivered_at:
        order.delivered_at = datetime.utcnow()

    await db.commit()
    await db.refresh(order)
    return order


@router.delete("/{order_id}", status_code=status.HTTP_204_NO_CONTENT)
async def cancel_order(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Order)
        .options(selectinload(Order.items))
        .where(Order.id == order_id, Order.user_id == current_user.id)
    )
    order = result.scalar_one_or_none()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    if order.status not in [OrderStatus.PENDING, OrderStatus.CONFIRMED]:
        raise HTTPException(status_code=400, detail="Cannot cancel order at this stage")

    # Restore stock
    for item in order.items:
        product_result = await db.execute(select(Product).where(Product.id == item.product_id))
        product = product_result.scalar_one_or_none()
        if product:
            product.stock_quantity += item.quantity

    order.status = OrderStatus.CANCELLED
    await db.commit()