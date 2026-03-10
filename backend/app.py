from flask import Flask, request, jsonify
from flask_cors import CORS
import datetime

app = Flask(__name__)
CORS(app)

# ---------------- PRODUCTS ----------------

products = [
    {"id": 1, "name": "Mango Pickle", "description": "Tangy homemade mango pickle", "category": "pickles", "price": 250, "image_url": "/images/Mango_Pickle.png", "stock_quantity": 50},
    {"id": 2, "name": "Mixed Vegetable Pickle", "description": "Crunchy vegetable pickle", "category": "pickles", "price": 200, "image_url": "/images/Mixed_Vegetable_Pickle.png", "stock_quantity": 45},
    {"id": 3, "name": "Lemon Pickle", "description": "Zesty lemon pickle", "category": "pickles", "price": 180, "image_url": "/images/Lemon_Pickle.png", "stock_quantity": 60},
    {"id": 4, "name": "Chili Pickle", "description": "Spicy chili pickle", "category": "pickles", "price": 220, "image_url": "/images/Chili_Pickle.png", "stock_quantity": 40},
    {"id": 5, "name": "Masala Mix Snack", "description": "Crunchy masala mix", "category": "snacks", "price": 150, "image_url": "/images/Masala_Mix_Snack.png", "stock_quantity": 80},
    {"id": 6, "name": "Dry Fruit Combo", "description": "Healthy dry fruits", "category": "snacks", "price": 350, "image_url": "/images/Dry_Fruit_Combo.png", "stock_quantity": 35},
    {"id": 7, "name": "Spiced Cashews", "description": "Roasted spicy cashews", "category": "snacks", "price": 280, "image_url": "/images/Spiced_Cashews.png", "stock_quantity": 50},
    {"id": 8, "name": "Herb & Chili Mix", "description": "Herb flavored snack mix", "category": "snacks", "price": 120, "image_url": "/images/Herb_Chili_Mix.png", "stock_quantity": 70},
    {"id": 9, "name": "Combo Bundle", "description": "Pickles + snacks combo", "category": "combos", "price": 999, "image_url": "/images/Combo_Bundle.png", "stock_quantity": 25}
]

# ---------------- DELIVERY SLOTS ----------------

delivery_slots = [
    {"id": 1, "date": "2026-03-08", "time_slot": "10AM - 12PM", "available": True},
    {"id": 2, "date": "2026-03-08", "time_slot": "12PM - 2PM", "available": True},
    {"id": 3, "date": "2026-03-08", "time_slot": "2PM - 4PM", "available": True},
    {"id": 4, "date": "2026-03-08", "time_slot": "4PM - 6PM", "available": True}
]

# ---------------- ORDERS ----------------

orders = []

# ---------------- ROUTES ----------------

@app.route("/")
def home():
    return jsonify({"message": "Flask backend running"})


@app.route("/products", methods=["GET"])
def get_products():
    return jsonify(products)


@app.route("/delivery-slots", methods=["GET"])
def get_delivery_slots():
    return jsonify(delivery_slots)


@app.route("/create-order", methods=["POST"])
def create_order():

    data = request.json

    items = data.get("items", [])
    processed_items = []

    for item in items:

        product = next((p for p in products if p["id"] == item["product"]["id"]), None)

        if product:
            processed_items.append({
                "product_id": product["id"],
                "product_name": product["name"],
                "price": product["price"],
                "quantity": item["quantity"]
            })

    total = sum(i["price"] * i["quantity"] for i in processed_items)

    order_number = f"ORD-{int(datetime.datetime.now().timestamp())}"

    order = {
        "orderNumber": order_number,
        "items": processed_items,
        "total": total,
        "delivery_slot": data.get("delivery_slot"),
        "instructions": data.get("instructions"),
        "created_at": str(datetime.datetime.now())
    }

    orders.append(order)

    return jsonify({
        "message": "Order created successfully",
        "orderNumber": order_number
    })


@app.route("/orders", methods=["GET"])
def get_orders():
    return jsonify(orders)

@app.route("/add-product", methods=["POST"])
def add_product():
    data = request.json

    name = data["name"]
    description = data["description"]
    price = data["price"]
    category = data["category"]
    image_url = data["image_url"]
    stock_quantity = data["stock_quantity"]

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO products (name, description, price, category, image_url, stock_quantity)
        VALUES (%s, %s, %s, %s, %s, %s)
    """, (name, description, price, category, image_url, stock_quantity))

    conn.commit()

    return {"message": "Product added"}

if __name__ == "__main__":
    app.run(debug=True)