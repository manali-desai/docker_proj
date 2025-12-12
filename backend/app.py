from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/", methods=["GET"])
def home():
    return "Flask backend is running OK!", 200

@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")

    if not name or not email:
        return jsonify({"error": "Name and email are required"}), 400

    print(f"Received: {name} | {email}")

    return jsonify({"message": f"Hello {name}, your form was submitted successfully!"})

if __name__ == "__main__":
     app.run(host="0.0.0.0", port=8000, debug=True)

