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
            access_token = create_access_token(identity=user_id)
            return jsonify({
                "message": "Login successful",
                "access_token": access_token
            }), 200
        else:
            return jsonify({"message": "Invalid credentials"}), 401
    finally:
        cursor.close()
        connection.close()


if __name__ == "__main__":
    app.run(debug=True)