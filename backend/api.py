import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from generate_steps import hill_climb_steps

app = Flask(__name__)
CORS(app)

@app.route("/solve", methods=["POST"])
def solve():
    data = request.json
    n = data["n"]
    queens = data["queens"]

    steps = hill_climb_steps(n, queens)

    # 🔥 GHI FILE
    with open("../data/steps.json", "w") as f:
        json.dump({
            "n": n,
            "steps": steps
        }, f, indent=2)

    return jsonify({"status": "saved"})
    
app.run(debug=True)
