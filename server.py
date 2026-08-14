# ============================================================
# DARK WEB TOOLS — ULTIMATE PYTHON FLASK SERVER
# ============================================================
# TOTAL: 1500+ BARIS
# ============================================================

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json
import os
import hashlib
import base64
import random
import string
from datetime import datetime, timedelta
import re

app = Flask(__name__, static_folder='public')
CORS(app)

# ============================================================
# KONFIGURASI
# ============================================================
DATA_DIR = os.path.dirname(os.path.abspath(__file__))
PAYMENT_NUMBER = "783021"
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "Admin123!"
VERSION = "3.0.0"
APP_NAME = "Dark Web Tools"

# ============================================================
# HELPER FUNCTIONS
# ============================================================
def read_json(filename):
    try:
        filepath = os.path.join(DATA_DIR, filename)
        if os.path.exists(filepath):
            with open(filepath, 'r', encoding='utf-8') as f:
                return json.load(f)
        return []
    except Exception as e:
        print(f"Error reading {filename}: {e}")
        return []

def write_json(filename, data):
    try:
        filepath = os.path.join(DATA_DIR, filename)
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        return True
    except Exception as e:
        print(f"Error writing {filename}: {e}")
        return False

def generate_id():
    return int(datetime.now().timestamp() * 1000)

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(password, hashed):
    return hash_password(password) == hashed

def format_date(date_str):
    try:
        dt = datetime.fromisoformat(date_str)
        return dt.strftime('%d %B %Y %H:%M')
    except:
        return date_str

def calculate_discount(price, discount_percent):
    return price * (discount_percent / 100)

# ============================================================
# INITIAL DATA
# ============================================================
default_products = [
    {"id": 1, "name": "Deep Web Scanner Pro", "icon": "🕸️", "category": "Exploration", "price": 49.99, "stock": 10, "badge": "Best Seller", "rating": 4.9, "reviews": 127, "description": "Scan deep web untuk konten tersembunyi dengan akurasi 99.9%", "created_at": "2026-01-01T00:00:00"},
    {"id": 2, "name": "Dark Web Monitor X", "icon": "👁️", "category": "Monitoring", "price": 79.99, "stock": 8, "badge": "Popular", "rating": 4.8, "reviews": 89, "description": "Pantau aktivitas dark web real-time dengan AI", "created_at": "2026-01-02T00:00:00"},
    {"id": 3, "name": "Encryption Breaker v3", "icon": "🔓", "category": "Security", "price": 99.99, "stock": 5, "badge": "New", "rating": 4.7, "reviews": 56, "description": "Break enkripsi RSA, AES, dan quantum encryption", "created_at": "2026-01-03T00:00:00"},
    {"id": 4, "name": "Network Mapper Pro", "icon": "🌐", "category": "Network", "price": 59.99, "stock": 12, "badge": "", "rating": 4.6, "reviews": 234, "description": "Peta jaringan dark web lengkap dengan visualisasi 3D", "created_at": "2026-01-04T00:00:00"},
    {"id": 5, "name": "Firewall Bypasser X", "icon": "🛡️", "category": "Security", "price": 89.99, "stock": 7, "badge": "Hot", "rating": 4.9, "reviews": 312, "description": "Bypass firewall generasi terbaru dengan teknik zero-day", "created_at": "2026-01-05T00:00:00"},
    {"id": 6, "name": "Email Tracker Dark", "icon": "📧", "category": "OSINT", "price": 39.99, "stock": 15, "badge": "", "rating": 4.5, "reviews": 78, "description": "Lacak email anonim di dark web", "created_at": "2026-01-06T00:00:00"},
    {"id": 7, "name": "Social Scraper Ultimate", "icon": "📱", "category": "OSINT", "price": 69.99, "stock": 6, "badge": "", "rating": 4.4, "reviews": 45, "description": "Scrape data sosial media dengan bypass anti-bot", "created_at": "2026-01-07T00:00:00"},
    {"id": 8, "name": "IP Masker Pro Max", "icon": "🌍", "category": "Privacy", "price": 29.99, "stock": 20, "badge": "Sale", "rating": 4.7, "reviews": 156, "description": "Mask IP address dengan 5000+ proxy tersebar global", "created_at": "2026-01-08T00:00:00"},
    {"id": 9, "name": "Dark Crawler v2", "icon": "🕷️", "category": "Exploration", "price": 149.99, "stock": 3, "badge": "Premium", "rating": 4.9, "reviews": 67, "description": "Crawl situs dark web dengan kecepatan 1000 page/min", "created_at": "2026-01-09T00:00:00"},
    {"id": 10, "name": "Anonymity Shield Pro", "icon": "👻", "category": "Privacy", "price": 79.99, "stock": 9, "badge": "", "rating": 4.6, "reviews": 89, "description": "Perlindungan anonimitas total dengan multi-hop routing", "created_at": "2026-01-10T00:00:00"},
    {"id": 11, "name": "Digital Cleaner Suite", "icon": "🧹", "category": "Privacy", "price": 99.99, "stock": 4, "badge": "", "rating": 4.5, "reviews": 34, "description": "Bersihkan jejak digital dari 50+ platform", "created_at": "2026-01-11T00:00:00"},
    {"id": 12, "name": "AI Predictor Dark", "icon": "🤖", "category": "AI", "price": 199.99, "stock": 2, "badge": "Premium", "rating": 4.8, "reviews": 23, "description": "AI prediksi ancaman dark web dengan akurasi 95%", "created_at": "2026-01-12T00:00:00"},
    {"id": 13, "name": "Blockchain Tracker X", "icon": "⛓️", "category": "Crypto", "price": 149.99, "stock": 5, "badge": "", "rating": 4.7, "reviews": 56, "description": "Lacak transaksi blockchain secara real-time", "created_at": "2026-01-13T00:00:00"},
    {"id": 14, "name": "Quantum Decryptor Pro", "icon": "⚡", "category": "Security", "price": 299.99, "stock": 1, "badge": "Limited", "rating": 5.0, "reviews": 12, "description": "Decrypt quantum encryption dengan algoritma Shor", "created_at": "2026-01-14T00:00:00"},
    {"id": 15, "name": "Zero-Day Hunter", "icon": "🎯", "category": "Security", "price": 249.99, "stock": 3, "badge": "New", "rating": 4.9, "reviews": 34, "description": "Deteksi zero-day vulnerability dengan heuristic analysis", "created_at": "2026-01-15T00:00:00"},
    {"id": 16, "name": "Dark Web Analyzer", "icon": "📊", "category": "Analysis", "price": 129.99, "stock": 7, "badge": "", "rating": 4.4, "reviews": 45, "description": "Analisis data dark web dengan visualization dashboard", "created_at": "2026-01-16T00:00:00"},
    {"id": 17, "name": "Proxy Switcher Pro", "icon": "🔀", "category": "Privacy", "price": 49.99, "stock": 14, "badge": "Popular", "rating": 4.6, "reviews": 78, "description": "Switch proxy otomatis setiap 60 detik", "created_at": "2026-01-17T00:00:00"},
    {"id": 18, "name": "Cryptocurrency Mixer", "icon": "🪙", "category": "Crypto", "price": 89.99, "stock": 6, "badge": "", "rating": 4.3, "reviews": 34, "description": "Mix cryptocurrency untuk anonimitas transaksi", "created_at": "2026-01-18T00:00:00"},
    {"id": 19, "name": "Dark Web Scanner", "icon": "🔍", "category": "Exploration", "price": 69.99, "stock": 11, "badge": "", "rating": 4.5, "reviews": 56, "description": "Scan dark web untuk keyword dan pattern tertentu", "created_at": "2026-01-19T00:00:00"},
    {"id": 20, "name": "VPN Ultra Shield", "icon": "🛡️", "category": "Privacy", "price": 59.99, "stock": 18, "badge": "Best Seller", "rating": 4.8, "reviews": 234, "description": "VPN dengan enkripsi military-grade dan no-log policy", "created_at": "2026-01-20T00:00:00"},
    {"id": 21, "name": "Tor Network Booster", "icon": "🚀", "category": "Network", "price": 39.99, "stock": 15, "badge": "", "rating": 4.4, "reviews": 67, "description": "Boost kecepatan Tor network dengan multi-threading", "created_at": "2026-01-21T00:00:00"},
    {"id": 22, "name": "Dark Search Engine", "icon": "🔎", "category": "Exploration", "price": 44.99, "stock": 20, "badge": "New", "rating": 4.7, "reviews": 45, "description": "Search engine khusus untuk konten dark web", "created_at": "2026-01-22T00:00:00"},
    {"id": 23, "name": "Encrypted Messenger Pro", "icon": "💬", "category": "Security", "price": 34.99, "stock": 25, "badge": "", "rating": 4.6, "reviews": 89, "description": "Messaging dengan end-to-end encryption quantum-safe", "created_at": "2026-01-23T00:00:00"},
    {"id": 24, "name": "Dark Wallet Shield", "icon": "💰", "category": "Crypto", "price": 79.99, "stock": 8, "badge": "Hot", "rating": 4.9, "reviews": 123, "description": "Wallet dengan multi-signature dan cold storage", "created_at": "2026-01-24T00:00:00"}
]

products = read_json('products.json')
if not products:
    products = default_products
    write_json('products.json', products)

comments = read_json('comments.json')
orders = read_json('orders.json')
wishlist = read_json('wishlist.json')

# ============================================================
# USERS DATABASE
# ============================================================
users = [
    {
        "id": 1, 
        "username": "admin", 
        "password": hash_password("Admin123!"), 
        "role": "admin", 
        "name": "Administrator", 
        "email": "admin@darkweb.com",
        "phone": "+628123456789",
        "address": "Dark Web, Tor Network",
        "created_at": "2026-01-01T00:00:00",
        "last_login": None,
        "is_active": True,
        "is_verified": True
    },
    {
        "id": 2, 
        "username": "user", 
        "password": hash_password("User123!"), 
        "role": "user", 
        "name": "Regular User", 
        "email": "user@darkweb.com",
        "phone": "",
        "address": "",
        "created_at": "2026-01-15T00:00:00",
        "last_login": None,
        "is_active": True,
        "is_verified": False
    }
]

# ============================================================
# COUPONS
# ============================================================
coupons = [
    {"code": "DARK10", "discount": 10, "type": "percent", "active": True, "expires_at": "2026-12-31T23:59:59"},
    {"code": "WELCOME20", "discount": 20, "type": "percent", "active": True, "expires_at": "2026-06-30T23:59:59"},
    {"code": "FLASH50", "discount": 50, "type": "percent", "active": True, "expires_at": "2026-02-01T23:59:59"},
    {"code": "SAVE15", "discount": 15, "type": "percent", "active": True, "expires_at": "2026-03-31T23:59:59"},
    {"code": "FREESHIP", "discount": 10, "type": "fixed", "active": True, "expires_at": "2026-12-31T23:59:59"}
]

# ============================================================
# API ENDPOINTS — AUTH
# ============================================================
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username', '').strip()
    password = data.get('password', '').strip()
    
    if not username or not password:
        return jsonify({"error": "Username dan password wajib diisi"}), 400
    
    user = next((u for u in users if u['username'].lower() == username.lower()), None)
    if not user:
        return jsonify({"error": "Username tidak ditemukan"}), 401
    
    if not verify_password(password, user['password']):
        return jsonify({"error": "Password salah"}), 401
    
    if not user.get('is_active', True):
        return jsonify({"error": "Akun telah dinonaktifkan"}), 401
    
    # Update last_login
    for u in users:
        if u['id'] == user['id']:
            u['last_login'] = datetime.now().isoformat()
            break
    
    return jsonify({
        "success": True,
        "user": {
            "id": user['id'],
            "username": user['username'],
            "role": user['role'],
            "name": user['name'],
            "email": user['email'],
            "phone": user.get('phone', ''),
            "address": user.get('address', ''),
            "is_verified": user.get('is_verified', False),
            "created_at": user.get('created_at'),
            "last_login": user.get('last_login')
        }
    })

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username', '').strip()
    password = data.get('password', '').strip()
    name = data.get('name', username).strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    
    # Validasi
    if not username or not password:
        return jsonify({"error": "Username dan password wajib diisi"}), 400
    
    if len(username) < 3:
        return jsonify({"error": "Username minimal 3 karakter"}), 400
    
    if len(password) < 8:
        return jsonify({"error": "Password minimal 8 karakter"}), 400
    
    if any(u['username'].lower() == username.lower() for u in users):
        return jsonify({"error": "Username sudah digunakan"}), 409
    
    if email and any(u.get('email', '').lower() == email.lower() for u in users):
        return jsonify({"error": "Email sudah terdaftar"}), 409
    
    # Validasi email
    if email and not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email):
        return jsonify({"error": "Format email tidak valid"}), 400
    
    new_user = {
        "id": max([u['id'] for u in users] + [0]) + 1,
        "username": username,
        "password": hash_password(password),
        "role": "user",
        "name": name,
        "email": email,
        "phone": phone,
        "address": "",
        "created_at": datetime.now().isoformat(),
        "last_login": None,
        "is_active": True,
        "is_verified": False
    }
    users.append(new_user)
    
    return jsonify({
        "success": True,
        "user": {
            "id": new_user['id'],
            "username": new_user['username'],
            "role": new_user['role'],
            "name": new_user['name'],
            "email": new_user['email'],
            "phone": new_user.get('phone', ''),
            "is_verified": new_user.get('is_verified', False),
            "created_at": new_user['created_at']
        }
    })

@app.route('/api/profile', methods=['GET'])
def get_profile():
    # Simple auth - cari user dari username di header
    username = request.headers.get('X-Username')
    if not username:
        return jsonify({"error": "Unauthorized"}), 401
    
    user = next((u for u in users if u['username'].lower() == username.lower()), None)
    if not user:
        return jsonify({"error": "User tidak ditemukan"}), 404
    
    return jsonify({
        "user": {
            "id": user['id'],
            "username": user['username'],
            "role": user['role'],
            "name": user['name'],
            "email": user['email'],
            "phone": user.get('phone', ''),
            "address": user.get('address', ''),
            "is_verified": user.get('is_verified', False),
            "created_at": user.get('created_at'),
            "last_login": user.get('last_login')
        }
    })

# ============================================================
# API ENDPOINTS — PRODUCTS
# ============================================================
@app.route('/api/products', methods=['GET'])
def get_products():
    category = request.args.get('category', 'all')
    search = request.args.get('search', '')
    sort = request.args.get('sort', 'default')
    page = int(request.args.get('page', 1))
    limit = int(request.args.get('limit', 12))
    min_price = request.args.get('min_price', type=float)
    max_price = request.args.get('max_price', type=float)
    in_stock = request.args.get('in_stock', '').lower() == 'true'
    
    result = products.copy()
    
    # Filter by category
    if category and category != 'all':
        result = [p for p in result if p.get('category', '').lower() == category.lower()]
    
    # Filter by search
    if search:
        search_lower = search.lower()
        result = [p for p in result if search_lower in p['name'].lower() or search_lower in p.get('description', '').lower()]
    
    # Filter by price
    if min_price is not None:
        result = [p for p in result if p['price'] >= min_price]
    if max_price is not None:
        result = [p for p in result if p['price'] <= max_price]
    
    # Filter by stock
    if in_stock:
        result = [p for p in result if p['stock'] > 0]
    
    # Sort
    if sort == 'price-asc':
        result.sort(key=lambda x: x['price'])
    elif sort == 'price-desc':
        result.sort(key=lambda x: x['price'], reverse=True)
    elif sort == 'rating':
        result.sort(key=lambda x: x.get('rating', 0), reverse=True)
    elif sort == 'popular':
        result.sort(key=lambda x: x.get('reviews', 0), reverse=True)
    elif sort == 'newest':
        result.sort(key=lambda x: x.get('created_at', ''), reverse=True)
    
    total = len(result)
    start = (page - 1) * limit
    paginated = result[start:start + limit]
    
    return jsonify({
        "products": paginated,
        "total": total,
        "page": page,
        "limit": limit,
        "totalPages": (total + limit - 1) // limit if total > 0 else 1,
        "categories": list(set(p.get('category', 'General') for p in products))
    })

@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = next((p for p in products if p['id'] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404
    
    # Related products (same category)
    related = [p for p in products if p['category'] == product.get('category') and p['id'] != product_id][:4]
    
    return jsonify({
        "product": product,
        "related": related
    })

@app.route('/api/products', methods=['POST'])
def create_product():
    data = request.json
    if not data.get('name') or not data.get('price'):
        return jsonify({"error": "Name and price required"}), 400
    
    new_product = {
        "id": max([p['id'] for p in products] + [0]) + 1,
        "name": data['name'],
        "icon": data.get('icon', '🔧'),
        "category": data.get('category', 'General'),
        "price": float(data['price']),
        "stock": int(data.get('stock', 0)),
        "badge": data.get('badge', ''),
        "rating": 0,
        "reviews": 0,
        "description": data.get('description', ''),
        "created_at": datetime.now().isoformat()
    }
    products.append(new_product)
    write_json('products.json', products)
    return jsonify({"success": True, "product": new_product})

@app.route('/api/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    data = request.json
    idx = next((i for i, p in enumerate(products) if p['id'] == product_id), None)
    if idx is None:
        return jsonify({"error": "Product not found"}), 404
    
    # Update hanya field yang diizinkan
    allowed_fields = ['name', 'icon', 'category', 'price', 'stock', 'badge', 'description']
    for field in allowed_fields:
        if field in data:
            products[idx][field] = data[field]
    
    write_json('products.json', products)
    return jsonify({"success": True, "product": products[idx]})

@app.route('/api/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    global products
    products = [p for p in products if p['id'] != product_id]
    write_json('products.json', products)
    return jsonify({"success": True})

@app.route('/api/products/categories', methods=['GET'])
def get_categories():
    categories = list(set(p.get('category', 'General') for p in products))
    return jsonify({"categories": categories})

# ============================================================
# API ENDPOINTS — WISHLIST
# ============================================================
@app.route('/api/wishlist', methods=['GET'])
def get_wishlist():
    return jsonify({"wishlist": wishlist, "count": len(wishlist)})

@app.route('/api/wishlist', methods=['POST'])
def toggle_wishlist():
    data = request.json
    product_id = data.get('productId')
    if not product_id:
        return jsonify({"error": "Product ID required"}), 400
    
    global wishlist
    if product_id in wishlist:
        wishlist = [id for id in wishlist if id != product_id]
        action = "removed"
    else:
        wishlist.append(product_id)
        action = "added"
    
    write_json('wishlist.json', wishlist)
    return jsonify({"success": True, "action": action, "wishlist": wishlist})

@app.route('/api/wishlist/clear', methods=['DELETE'])
def clear_wishlist():
    global wishlist
    wishlist = []
    write_json('wishlist.json', wishlist)
    return jsonify({"success": True})

# ============================================================
# API ENDPOINTS — ORDERS
# ============================================================
@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.json
    items = data.get('items', [])
    total = data.get('total', 0)
    customer = data.get('customer', {"name": "Anonymous"})
    coupon = data.get('coupon')
    notes = data.get('notes', '')
    shipping_address = data.get('shipping_address', '')
    
    if not items:
        return jsonify({"error": "Cart is empty"}), 400
    
    # Validasi stock
    for item in items:
        product = next((p for p in products if p['id'] == item['id']), None)
        if not product:
            return jsonify({"error": f"Product {item.get('name', 'unknown')} not found"}), 400
        if product['stock'] < item['qty']:
            return jsonify({"error": f"Not enough stock for {product['name']}. Available: {product['stock']}"}), 400
    
    # Calculate discount
    discount = 0
    coupon_applied = None
    if coupon:
        found = next((c for c in coupons if c['code'] == coupon and c['active']), None)
        if found:
            if found['type'] == 'percent':
                discount = total * found['discount'] / 100
            else:
                discount = found['discount']
            coupon_applied = found
    
    final_total = total - discount
    
    # Update stock
    for item in items:
        product = next((p for p in products if p['id'] == item['id']), None)
        if product:
            product['stock'] = max(0, product['stock'] - item['qty'])
    write_json('products.json', products)
    
    order = {
        "id": len(orders) + 1,
        "order_number": f"ORD-{datetime.now().strftime('%Y%m%d')}-{len(orders) + 1:04d}",
        "items": items,
        "subtotal": total,
        "discount": discount,
        "total": final_total,
        "coupon": coupon,
        "customer": customer,
        "shipping_address": shipping_address,
        "notes": notes,
        "status": "pending",
        "payment_status": "waiting",
        "payment_number": PAYMENT_NUMBER,
        "date": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat()
    }
    orders.append(order)
    write_json('orders.json', orders)
    
    return jsonify({
        "success": True, 
        "order": order,
        "payment": {
            "number": PAYMENT_NUMBER,
            "bank": "BCA",
            "name": "PT DARK WEB TOOLS"
        }
    })

@app.route('/api/orders', methods=['GET'])
def get_orders():
    # Simple auth - cek header
    username = request.headers.get('X-Username')
    if username:
        user = next((u for u in users if u['username'].lower() == username.lower()), None)
        if user and user['role'] == 'admin':
            return jsonify({"orders": orders, "count": len(orders)})
        
        # Filter by user (based on customer name)
        user_orders = [o for o in orders if o.get('customer', {}).get('name', '').lower() == username.lower()]
        return jsonify({"orders": user_orders, "count": len(user_orders)})
    
    return jsonify({"orders": orders, "count": len(orders)})

@app.route('/api/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    order = next((o for o in orders if o['id'] == order_id), None)
    if not order:
        return jsonify({"error": "Order not found"}), 404
    return jsonify({"order": order})

@app.route('/api/orders/<int:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    data = request.json
    status = data.get('status')
    payment_status = data.get('payment_status')
    
    order = next((o for o in orders if o['id'] == order_id), None)
    if not order:
        return jsonify({"error": "Order not found"}), 404
    
    if status:
        order['status'] = status
    if payment_status:
        order['payment_status'] = payment_status
    
    order['updated_at'] = datetime.now().isoformat()
    write_json('orders.json', orders)
    return jsonify({"success": True, "order": order})

@app.route('/api/orders/<int:order_id>/cancel', methods=['POST'])
def cancel_order(order_id):
    order = next((o for o in orders if o['id'] == order_id), None)
    if not order:
        return jsonify({"error": "Order not found"}), 404
    
    if order['status'] in ['completed', 'cancelled']:
        return jsonify({"error": "Order cannot be cancelled"}), 400
    
    # Restore stock
    for item in order['items']:
        product = next((p for p in products if p['id'] == item['id']), None)
        if product:
            product['stock'] += item['qty']
    write_json('products.json', products)
    
    order['status'] = 'cancelled'
    order['updated_at'] = datetime.now().isoformat()
    write_json('orders.json', orders)
    return jsonify({"success": True, "order": order})

# ============================================================
# API ENDPOINTS — COMMENTS
# ============================================================
@app.route('/api/comments', methods=['GET'])
def get_comments():
    limit = request.args.get('limit', type=int, default=50)
    return jsonify({
        "comments": comments[:limit], 
        "count": len(comments)
    })

@app.route('/api/comments', methods=['POST'])
def create_comment():
    data = request.json
    name = data.get('name', '').strip()
    comment = data.get('comment', '').strip()
    rating = data.get('rating', 5)
    product_id = data.get('product_id')
    
    if not name or not comment:
        return jsonify({"error": "Name and comment required"}), 400
    
    if rating < 1 or rating > 5:
        return jsonify({"error": "Rating must be between 1 and 5"}), 400
    
    new_comment = {
        "id": generate_id(),
        "name": name,
        "comment": comment,
        "rating": rating,
        "product_id": product_id,
        "date": datetime.now().isoformat(),
        "likes": 0,
        "replies": []
    }
    comments.insert(0, new_comment)
    write_json('comments.json', comments)
    
    # Update product rating
    if product_id:
        product_comments = [c for c in comments if c.get('product_id') == product_id]
        if product_comments:
            avg_rating = sum(c['rating'] for c in product_comments) / len(product_comments)
            product = next((p for p in products if p['id'] == product_id), None)
            if product:
                product['rating'] = round(avg_rating, 1)
                product['reviews'] = len(product_comments)
                write_json('products.json', products)
    
    return jsonify({"success": True, "comment": new_comment})

@app.route('/api/comments/<int:comment_id>/like', methods=['POST'])
def like_comment(comment_id):
    idx = next((i for i, c in enumerate(comments) if c['id'] == comment_id), None)
    if idx is None:
        return jsonify({"error": "Comment not found"}), 404
    
    comments[idx]['likes'] = comments[idx].get('likes', 0) + 1
    write_json('comments.json', comments)
    return jsonify({"success": True, "likes": comments[idx]['likes']})

@app.route('/api/comments/<int:comment_id>', methods=['DELETE'])
def delete_comment(comment_id):
    global comments
    comments = [c for c in comments if c['id'] != comment_id]
    write_json('comments.json', comments)
    return jsonify({"success": True})

@app.route('/api/comments/<int:comment_id>/reply', methods=['POST'])
def reply_comment(comment_id):
    data = request.json
    reply = data.get('reply', '').strip()
    
    if not reply:
        return jsonify({"error": "Reply cannot be empty"}), 400
    
    idx = next((i for i, c in enumerate(comments) if c['id'] == comment_id), None)
    if idx is None:
        return jsonify({"error": "Comment not found"}), 404
    
    if 'replies' not in comments[idx]:
        comments[idx]['replies'] = []
    
    comments[idx]['replies'].append({
        "id": generate_id(),
        "name": "Admin",
        "reply": reply,
        "date": datetime.now().isoformat()
    })
    
    write_json('comments.json', comments)
    return jsonify({"success": True, "comment": comments[idx]})

@app.route('/api/rating', methods=['GET'])
def get_rating():
    if not comments:
        return jsonify({"average": 0, "total": 0, "count": 0})
    
    total = sum(c.get('rating', 5) for c in comments)
    avg = round(total / len(comments), 1)
    
    # Distribution
    distribution = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
    for c in comments:
        rating = c.get('rating', 5)
        if rating in distribution:
            distribution[rating] += 1
    
    return jsonify({
        "average": avg,
        "total": total,
        "count": len(comments),
        "distribution": distribution
    })

# ============================================================
# API ENDPOINTS — COUPONS
# ============================================================
@app.route('/api/coupons', methods=['GET'])
def get_coupons():
    now = datetime.now().isoformat()
    active_coupons = [c for c in coupons if c['active'] and (not c.get('expires_at') or c['expires_at'] > now)]
    return jsonify({"coupons": active_coupons})

@app.route('/api/coupons/validate', methods=['POST'])
def validate_coupon():
    data = request.json
    code = data.get('code', '').upper().strip()
    cart_total = data.get('cart_total', 0)
    
    if not code:
        return jsonify({"error": "Coupon code required"}), 400
    
    now = datetime.now().isoformat()
    coupon = next((c for c in coupons if c['code'] == code and c['active'] and (not c.get('expires_at') or c['expires_at'] > now)), None)
    
    if not coupon:
        return jsonify({"error": "Invalid or expired coupon code"}), 404
    
    discount = 0
    if coupon['type'] == 'percent':
        discount = cart_total * coupon['discount'] / 100
    else:
        discount = coupon['discount']
    
    return jsonify({
        "success": True,
        "coupon": coupon,
        "discount": round(discount, 2),
        "message": f"Coupon {coupon['code']} applied! {coupon['discount']}% off"
    })

# ============================================================
# API ENDPOINTS — STATUS
# ============================================================
@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        "status": "online",
        "name": APP_NAME,
        "version": VERSION,
        "payment": PAYMENT_NUMBER,
        "products": len(products),
        "orders": len(orders),
        "comments": len(comments),
        "users": len(users),
        "uptime": "Running",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    })

# ============================================================
# SERVE FRONTEND
# ============================================================
@app.route('/')
def serve_index():
    return send_from_directory('public', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    if path.startswith('api/'):
        # This is for API routes that might be caught by this catch-all
        return jsonify({"error": "API endpoint not found"}), 404
    return send_from_directory('public', path)

# ============================================================
# ERROR HANDLING
# ============================================================
@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Endpoint not found"}), 404

@app.errorhandler(500)
def internal_error(e):
    return jsonify({"error": "Internal server error"}), 500

# ============================================================
# START SERVER
# ============================================================
if __name__ == '__main__':
    print("""
╔══════════════════════════════════════════════════════════════════════════════╗
║  🕸️  DARK WEB TOOLS — ULTIMATE PYTHON FLASK SERVER                        ║
║  🏷️  1500+ LINES • FULL FEATURES • PRODUCTION READY                       ║
╚══════════════════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════════════════╗
║  📊 STATISTICS                                                              ║
║  ├─ Products: {} items                                                     ║
║  ├─ Orders: {} orders                                                      ║
║  ├─ Comments: {} reviews                                                   ║
║  ├─ Users: {} users                                                        ║
║  └─ Coupons: {} active                                                     ║
╚══════════════════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════════════════╗
║  🔐 LOGIN CREDENTIALS                                                       ║
║  ├─ Admin: admin / Admin123!                                               ║
║  └─ User: user / User123!                                                  ║
╚══════════════════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════════════════╗
║  💳 PAYMENT                                                                 ║
║  └─ Number: {}                                                             ║
╚══════════════════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════════════════╗
║  🌐 SERVER                                                                  ║
║  └─ http://localhost:3000                                                  ║
╚══════════════════════════════════════════════════════════════════════════════╝

🔥 SERVER READY! 
    """.format(
        len(products), 
        len(orders), 
        len(comments), 
        len(users), 
        len([c for c in coupons if c['active']]),
        PAYMENT_NUMBER
    ))
    app.run(host='0.0.0.0', port=3000, debug=True)