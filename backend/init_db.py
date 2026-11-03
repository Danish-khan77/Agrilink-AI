import asyncio
import sys
import os

# Add backend to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.session import engine, Base, init_db
from app.models import User, UserRole, Category, Product, FarmerProfile
from app.core.security import get_password_hash
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import sessionmaker
from decimal import Decimal


async def seed_data():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)
    async with async_session() as db:
        # Create categories
        categories = [
            {"name": "Grains & Cereals", "slug": "grains", "description": "Rice, wheat, barley, millets and more", "sort_order": 1},
            {"name": "Fresh Vegetables", "slug": "vegetables", "description": "Seasonal vegetables from local farms", "sort_order": 2},
            {"name": "Organic Produce", "slug": "organic", "description": "Certified organic fruits and vegetables", "sort_order": 3},
            {"name": "Kitchen Staples", "slug": "staples", "description": "Flours, pulses, spices and everyday essentials", "sort_order": 4},
        ]

        for cat_data in categories:
            result = await db.execute(select(Category).where(Category.slug == cat_data["slug"]))
            if not result.scalar_one_or_none():
                category = Category(**cat_data)
                db.add(category)

        await db.commit()
        print("Database initialized with seed data!")


if __name__ == "__main__":
    from sqlalchemy import select
    asyncio.run(seed_data())