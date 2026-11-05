from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
import os
from datetime import timedelta

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:postgres@localhost:5432/agrilink_ai'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'your-secret-key-change-in-production'
app.config['JWT_SECRET_KEY'] = 'jwt-secret-change-in-production'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)
CORS(app, origins=["http://localhost:5173", "http://localhost:3000"])

# ================= MODELS =================

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    phone = db.Column(db.String(20), nullable=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default='buyer')  # buyer, farmer, logistics
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    
    def set_password(self, password):
        self.hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    
    def check_password(self, password):
        return bcrypt.check_password_hash(self.hashed_password, password)

class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    slug = db.Column(db.String(100), unique=True, nullable=False)
    image_url = db.Column(db.String(500))
    is_active = db.Column(db.Boolean, default=True)

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    category_id = db.Column(db.Integer, db.ForeignKey('category.id'), nullable=False)
    farmer_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    name = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Float, nullable=False)
    original_price = db.Column(db.Float)
    unit = db.Column(db.String(50), default='kg')
    stock_quantity = db.Column(db.Integer, default=0)
    min_order_quantity = db.Column(db.Integer, default=1)
    is_organic = db.Column(db.Boolean, default=False)
    is_featured = db.Column(db.Boolean, default=False)
    is_active = db.Column(db.Boolean, default=True)
    images = db.Column(db.JSON, default=list)
    harvest_date = db.Column(db.Date)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

class CartItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    quantity = db.Column(db.Integer, default=1)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    order_number = db.Column(db.String(50), unique=True, nullable=False)
    status = db.Column(db.String(50), default='pending')
    subtotal = db.Column(db.Float, nullable=False)
    delivery_fee = db.Column(db.Float, default=50)
    total = db.Column(db.Float, nullable=False)
    shipping_address = db.Column(db.JSON, nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

class OrderItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey('order.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    unit_price = db.Column(db.Float, nullable=False)

# ================= AUTH ROUTES =================

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    data = request.get_json()
    
    if User.query.filter_by(email=data.get('email')).first():
        return jsonify({'error': 'Email already registered'}), 400
    
    user = User(
        email=data.get('email'),
        full_name=data.get('full_name'),
        phone=data.get('phone'),
        role=data.get('role', 'buyer')
    )
    user.set_password(data.get('password'))
    
    db.session.add(user)
    db.session.commit()
    
    access_token = create_access_token(identity=str(user.id))
    return jsonify({
        'token': access_token,
        'user': {
            'id': user.id,
            'name': user.full_name,
            'email': user.email,
            'role': user.role
        }
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data.get('email')).first()
    
    if not user or not user.check_password(data.get('password')):
        return jsonify({'error': 'Invalid email or password'}), 401
    
    access_token = create_access_token(identity=str(user.id))
    return jsonify({
        'token': access_token,
        'user': {
            'id': user.id,
            'name': user.full_name,
            'email': user.email,
            'role': user.role
        }
    })

# ================= PRODUCTS =================

@app.route('/api/products', methods=['GET'])
def get_products():
    category = request.args.get('category')
    search = request.args.get('search')
    organic = request.args.get('organic')
    
    query = Product.query.filter_by(is_active=True)
    
    if category and category != 'all':
        query = query.join(Category).filter(Category.slug == category)
    
    if search:
        query = query.filter(Product.name.ilike(f'%{search}%'))
    
    if organic == 'true':
        query = query.filter_by(is_organic=True)
    
    products = query.all()
    return jsonify([{
        'id': p.id,
        'name': p.name,
        'description': p.description,
        'price': p.price,
        'original_price': p.original_price,
        'unit': p.unit,
        'stock_quantity': p.stock_quantity,
        'is_organic': p.is_organic,
        'is_featured': p.is_featured,
        'images': p.images,
        'category': p.category.name if p.category else None,
        'farmer_name': p.farmer.full_name if p.farmer else 'Unknown Farmer'
    } for p in products])

@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = Product.query.get_or_404(product_id)
    return jsonify({
        'id': product.id,
        'name': product.name,
        'description': product.description,
        'price': product.price,
        'original_price': product.original_price,
        'unit': product.unit,
        'stock_quantity': product.stock_quantity,
        'is_organic': product.is_organic,
        'is_featured': product.is_featured,
        'images': product.images,
        'category': product.category.name if product.category else None,
        'farmer_name': product.farmer.full_name if product.farmer else 'Unknown Farmer',
        'farmer_id': product.farmer_id
    })

@app.route('/api/products/categories', methods=['GET'])
def get_categories():
    categories = Category.query.filter_by(is_active=True).all()
    return jsonify([{
        'id': c.id,
        'name': c.name,
        'slug': c.slug,
        'image_url': c.image_url
    } for c in categories])

# ================= CART =================

@app.route('/api/cart', methods=['GET'])
@jwt_required()
def get_cart():
    current_user_id = get_jwt_identity()
    cart_items = CartItem.query.filter_by(user_id=current_user_id).all()
    
    result = []
    for item in cart_items:
        product = Product.query.get(item.product_id)
        result.append({
            'id': item.id,
            'product_id': item.product_id,
            'quantity': item.quantity,
            'product': {
                'id': product.id,
                'name': product.name,
                'price': product.price,
                'image': product.images[0] if product.images else None,
                'unit': product.unit
            }
        })
    return jsonify(result)

@app.route('/api/cart', methods=['POST'])
@jwt_required()
def add_to_cart():
    data = request.get_json()
    current_user_id = get_jwt_identity()
    
    existing = CartItem.query.filter_by(
        user_id=current_user_id,
        product_id=data['product_id']
    ).first()
    
    if existing:
        existing.quantity += data.get('quantity', 1)
    else:
        cart_item = CartItem(
            user_id=current_user_id,
            product_id=data['product_id'],
            quantity=data.get('quantity', 1)
        )
        db.session.add(cart_item)
    
    db.session.commit()
    return jsonify({'message': 'Added to cart'}), 201

@app.route('/api/cart/<int:item_id>', methods=['DELETE'])
@jwt_required()
def remove_from_cart(item_id):
    cart_item = CartItem.query.get_or_404(item_id)
    db.session.delete(cart_item)
    db.session.commit()
    return jsonify({'message': 'Removed from cart'})

# ================= ORDERS =================

@app.route('/api/orders', methods=['POST'])
@jwt_required()
def create_order():
    data = request.get_json()
    current_user_id = get_jwt_identity()
    
    import uuid
    order_number = f"AL{current_user_id}{int(__import__('time').time())}"
    
    cart_items = CartItem.query.filter_by(user_id=current_user_id).all()
    if not cart_items:
        return jsonify({'error': 'Cart is empty'}), 400
    
    subtotal = sum(ci.product.price * ci.quantity for ci in cart_items)
    delivery_fee = 50.0
    total = subtotal + delivery_fee
    
    order = Order(
        user_id=current_user_id,
        order_number=order_number,
        subtotal=subtotal,
        delivery_fee=delivery_fee,
        total=total,
        shipping_address=data.get('shipping_address', {})
    )
    db.session.add(order)
    db.session.flush()
    
    for item in cart_items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=item.product_id,
            quantity=item.quantity,
            unit_price=item.product.price
        )
        db.session.add(order_item)
    
    # Clear cart
    CartItem.query.filter_by(user_id=current_user_id).delete()
    
    db.session.commit()
    
    return jsonify({
        'order_id': order.id,
        'order_number': order.order_number,
        'total': order.total,
        'status': order.status
    }), 201

@app.route('/api/orders', methods=['GET'])
@jwt_required()
def get_orders():
    current_user_id = get_jwt_identity()
    orders = Order.query.filter_by(user_id=current_user_id).all()
    return jsonify([{
        'id': o.id,
        'order_number': o.order_number,
        'status': o.status,
        'total': o.total,
        'created_at': o.created_at.isoformat() if o.created_at else None
    } for o in orders])

# ================= INIT DB =================

with app.app_context():
    db.create_all()
    
    # Create default categories
    if not Category.query.first():
        categories = [
            {'name': 'Grains', 'slug': 'grains'},
            {'name': 'Vegetables', 'slug': 'vegetables'},
            {'name': 'Organic', 'slug': 'organic'},
            {'name': 'Staples', 'slug': 'staples'}
        ]
        for cat in categories:
            db.session.add(Category(**cat))
        db.session.commit()

if __name__ == '__main__':
    app.run(debug=True, port=5000)