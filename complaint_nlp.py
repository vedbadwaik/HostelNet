from flask import Flask, request, jsonify
import spacy

app = Flask(__name__)
nlp = spacy.load("en_core_web_sm")
priority_keywords = {"urgent": 3, "immediate": 3, "danger": 4, "repair": 2, "noise": 1, "clean": 1}

@app.route("/analyze", methods=["POST"])
def analyze_complaint():
    data = request.json
    text = data.get("text", "").lower()
    doc = nlp(text)
    priority = sum(priority_keywords.get(token.text, 0) for token in doc)
    return jsonify({"priority": min(priority, 5)})

if __name__ == "__main__":
    app.run(port=5000)
