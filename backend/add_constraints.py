import asyncio
import sys
sys.path.insert(0, 'C:/Users/Danish/Desktop/Agrilink-AI/backend')
from app.db.session import engine
from sqlalchemy import text

async def add_constraints():
    async with engine.begin() as conn:
        # Enable foreign keys
        await conn.execute(text('PRAGMA foreign_keys=ON'))
        
        # Check if unique index on slug exists
        result = await conn.execute(text("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='products' AND name='ix_products_slug'"))
        if not result.scalar_one_or_none():
            print('Creating unique index on products.slug...')
            await conn.execute(text('CREATE UNIQUE INDEX ix_products_slug ON products (slug)'))
            print('Unique index created.')
        else:
            print('Unique index on slug already exists.')
        
        # Check foreign key enforcement
        result = await conn.execute(text('PRAGMA foreign_keys'))
        print(f'Foreign keys enabled: {result.scalar_one()}')

asyncio.run(add_constraints())