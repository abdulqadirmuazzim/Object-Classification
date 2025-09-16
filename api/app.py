from flask import Flask, jsonify, request
from flask_cors import CORS
from imageProcess import predict_image

app = Flask("__main__")
cors = CORS(app, origins="*")

# upload folder configuration
app.config["UPLOAD_FOLDER"] = "uploads"


@app.route("/")
def home():
    return "<h1>Salam</h1>"


@app.route("/api/data")
def users():
    return jsonify({"users": ["Abdulqadir", "Ahmad", "Awwal", "Bala"]})


@app.route("/api/upload", methods=["POST"])
def upload():
    if "image" not in request.files:
        print(request.files)
        return jsonify({"error": "No file part in the request"}), 400
    else:
        file = request.files["image"]
        if file.filename:
            prediction = predict_image(file)
            return jsonify(prediction), 200
        else:
            return jsonify({"error": "No selected file"}), 400


if __name__ == "__main__":
    app.run(debug=True)
