from flask import Flask
from flask_cors import CORS
import mysql.connector
from flask import request, jsonify
import bcrypt
from flask_jwt_extended import JWTManager
from flask_jwt_extended import create_access_token
from flask_jwt_extended import jwt_required, get_jwt_identity

app = Flask(__name__)
CORS(app)

app.config["JWT_SECRET_KEY"] = "super-secret-key"
jwt = JWTManager(app)

def get_db_connection():
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="Vikas@1011",
        database="finrisk_ai"
    )
    return connection

@app.route("/")
def home():
    return "Backend is running"


# Signup route
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if(not name or not email or not password):
        return jsonify({"message": "Enter full data"}), 400
    
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        hashed_password.decode('utf-8')
        query = "INSERT INTO users (full_name, email, password) VALUES (%s, %s, %s)"
        values = (name, email, hashed_password)
        cursor.execute(query, values)
        connection.commit()
        return jsonify({"message": "User Created Successfully"}), 201
    except mysql.connector.Error as err:
        return jsonify({"message", str(err)}), 400
    finally:
        cursor.close()
        connection.close()


# Login Route
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    if(not email or not password):
        return jsonify({"message":"Give Full Data"}),400
    connection = get_db_connection()
    cursor = connection.cursor()
    try:
        cursor.execute("SELECT id, full_name, email, password FROM users WHERE email = %s", (email,))
        user  = cursor.fetchone()
        if not user:
            return jsonify({"message":"User Not Found"}),404
        stored_hash = user[3]
        user_id =user[0]
        if bcrypt.checkpw(password.encode('utf-8'), stored_hash.encode('utf-8')):
            access_token = create_access_token(identity=str(user_id))
            return jsonify({
                "message": "Login successful",
                "access_token": access_token
            }), 200
        else:
            return jsonify({"message": "Invalid credentials"}), 401
    finally:
        cursor.close()
        connection.close()

# Add Transaction
@app.route("/transaction", methods=["POST"])
@jwt_required()
def add_transaction():
    user_id = get_jwt_identity()
    data = request.json
    type=data.get("type")
    amount = data.get("amount")
    category = data.get("category")
    discription = data.get("discription")
    date = data.get("date")
    payment_method = data.get("paymentMethod")
    if not type or not amount:
        return jsonify({"message":"Type and Amount needed"}),400
    connection = get_db_connection()
    cursor = connection.cursor()
    cursor.execute("SELECT type, amount FROM transactions WHERE user_id = %s", (user_id,))
    all_transaction = cursor.fetchall()
    total_income = 0
    total_expense = 0

    for txn in all_transaction:
        if txn[0] == "income":
            total_income += float(txn[1])
        elif txn[0] == "expense":
                total_expense += float(txn[1])

    net_balance = total_income - total_expense

    if type == "expense" and float(amount) > net_balance:
        return jsonify({"message": "Not enough balance"}), 400
    try:
        cursor.execute("INSERT INTO transactions (user_id, type, amount, category, description, payment_method, created_at) VALUES (%s, %s, %s, %s, %s, %s, %s)", (user_id, type, amount, category, discription, payment_method, date))
        connection.commit()
        return jsonify({"message": "Transaction added successfully"}), 201
    finally:
        cursor.close()
        connection.close()

# Transaction History
@app.route("/transactions", methods=["GET"])
@jwt_required()
def get_transactions():
    connection = get_db_connection()
    cursor = connection.cursor()
    user_id = get_jwt_identity()
    cursor.execute("""
        SELECT id, type, amount, category, created_at
        FROM transactions
        WHERE user_id = %s
        ORDER BY created_at DESC
    """, (user_id,))

    transactions = cursor.fetchall()
    return jsonify(transactions), 200
    



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)