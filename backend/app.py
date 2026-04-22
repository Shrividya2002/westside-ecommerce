from flask import Flask, jsonify, request
from flask_cors import CORS
import pyodbc

app = Flask(__name__)
CORS(app)

SERVER = 'LAPTOP-BFRFKC8G'
DATABASE = 'WestSideDB'

def get_conn():
    conn = pyodbc.connect(
        f'DRIVER={{ODBC Driver 17 for SQL Server}};'
        f'SERVER={SERVER};DATABASE={DATABASE};Trusted_Connection=yes;'
    )
    return conn

@app.route('/api/products', methods=['GET'])
def get_products():
    category = request.args.get('category')
    conn = get_conn()
    cursor = conn.cursor()
    if category:
        cursor.execute("SELECT * FROM Products WHERE category=?", category)
    else:
        cursor.execute("SELECT * FROM Products")
    rows = cursor.fetchall()
    products = []
    for row in rows:
        products.append({
            'id': row.id, 'name': row.name,
            'category': row.category, 'subcategory': row.subcategory,
            'price': float(row.price), 'image_url': row.image_url,
            'description': row.description, 'stock': row.stock
        })
    conn.close()
    return jsonify(products)

@app.route('/api/products/<int:id>', methods=['GET'])
def get_product(id):
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM Products WHERE id=?", id)
    row = cursor.fetchone()
    conn.close()
    if row:
        return jsonify({'id': row.id, 'name': row.name,
            'category': row.category, 'subcategory': row.subcategory,
            'price': float(row.price), 'image_url': row.image_url,
            'description': row.description, 'stock': row.stock})
    return jsonify({'error': 'Not found'}), 404

@app.route('/api/orders', methods=['POST'])
def place_order():
    data = request.json
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO Orders (customer_name, customer_email, address, total_amount) VALUES (?,?,?,?)",
        data['name'], data['email'], data['address'], data['total']
    )
    conn.commit()
    conn.close()
    return jsonify({'message': 'Order placed successfully!'}), 201

if __name__ == '__main__':
    app.run(debug=True, port=5000)