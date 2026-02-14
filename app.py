
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="yourpassword",
    database="foodapp"
)

@app.route("/api/foods", methods=["GET"])
def get_foods():
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM foods")
    foods = cursor.fetchall()
    return jsonify(foods)

@app.route("/api/order", methods=["POST"])
def place_order():
    data = request.json
    name = data.get("name")
    food = data.get("food")

    cursor = db.cursor()
    cursor.execute(
        "INSERT INTO orders (customer_name, food_name) VALUES (%s, %s)",
        (name, food)
    )
    db.commit()

    return jsonify({"message": "Order placed successfully"})

if __name__ == "__main__":
    app.run(debug=True)
