from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, and_
from sqlalchemy.orm import selectinload
from typing import List, Any
from datetime import datetime, timedelta

from app.db.session import get_db
from app.models import User, UserRole, Order, OrderStatus, Product, OrderItem, Category, FarmerProfile
from app.schemas import OrderResponse
from app.api.deps import get_current_user, require_admin

router = APIRouter()


@router.get("/stats")
async def get_admin_stats(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    # User counts
    total_users = await db.execute(select(func.count(User.id)))
    total_buyers = await db.execute(select(func.count(User.id)).where(User.role == UserRole.BUYER))
    total_farmers = await db.execute(select(func.count(User.id)).where(User.role == UserRole.FARMER))
    total_logistics = await db.execute(select(func.count(User.id)).where(User.role == UserRole.LOGISTICS))
    total_admins = await db.execute(select(func.count(User.id)).where(User.role == UserRole.ADMIN))

    # Order stats
    total_orders = await db.execute(select(func.count(Order.id)))
    total_revenue = await db.execute(select(func.coalesce(func.sum(Order.total), 0)))
    total_sold = await db.execute(select(func.coalesce(func.sum(Order.subtotal), 0)))
    total_purchased = await db.execute(select(func.coalesce(func.sum(Order.total), 0)))
    total_delivery_fees = await db.execute(select(func.coalesce(func.sum(Order.delivery_fee), 0)))

    # Orders by status
    orders_by_status_result = await db.execute(
        select(Order.status, func.count(Order.id)).group_by(Order.status)
    )
    orders_by_status = {row[0].value: row[1] for row in orders_by_status_result.all()}

    # Product stats
    total_products = await db.execute(select(func.count(Product.id)))
    total_categories = await db.execute(select(func.count(Category.id)))

    # Recent orders
    recent_orders_result = await db.execute(
        select(Order)
        .options(selectinload(Order.items).selectinload(OrderItem.product))
        .order_by(Order.created_at.desc())
        .limit(10)
    )
    recent_orders = recent_orders_result.scalars().all()

    # Top selling products (by quantity sold)
    top_products_result = await db.execute(
        select(
            OrderItem.product_name,
            func.sum(OrderItem.quantity).label("total_quantity"),
            func.sum(OrderItem.total_price).label("total_revenue")
        )
        .group_by(OrderItem.product_name)
        .order_by(func.sum(OrderItem.quantity).desc())
        .limit(5)
    )
    top_products = [
        {
            "product_name": row[0],
            "total_quantity": int(row[1]),
            "total_revenue": float(row[2])
        }
        for row in top_products_result.all()
    ]

    return {
        "users": {
            "total": total_users.scalar(),
            "buyers": total_buyers.scalar(),
            "farmers": total_farmers.scalar(),
            "logistics": total_logistics.scalar(),
            "admins": total_admins.scalar(),
        },
        "orders": {
            "total": total_orders.scalar(),
            "total_revenue": float(total_revenue.scalar()),
            "total_sold": float(total_sold.scalar()),
            "total_purchased": float(total_purchased.scalar()),
            "total_delivery_fees": float(total_delivery_fees.scalar()),
            "by_status": orders_by_status,
        },
        "products": {
            "total": total_products.scalar(),
            "total_categories": total_categories.scalar(),
        },
        "top_products": top_products,
        "recent_orders": [OrderResponse.from_orm(o) for o in recent_orders],
    }


@router.get("/users", response_model=List[Any])
async def get_all_users(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_admin),
    page: int = 1,
    size: int = 50
):
    result = await db.execute(
        select(User)
        .order_by(User.created_at.desc())
        .offset((page - 1) * size)
        .limit(size)
    )
    return result.scalars().all()


@router.get("/orders", response_model=List[OrderResponse])
async def get_all_orders(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_admin),
    page: int = 1,
    size: int = 50
):
    result = await db.execute(
        select(Order)
        .options(selectinload(Order.items).selectinload(OrderItem.product))
        .order_by(Order.created_at.desc())
        .offset((page - 1) * size)
        .limit(size)
    )
    return result.scalars().all()
