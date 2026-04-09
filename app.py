from flask import Flask, render_template, request, jsonify
from features.ai import get_ai_response
from features.time_date import get_time, get_date
from voice.listen import take_command

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("index.html")

# Text command
@app.route("/command", methods=["POST"])
def command():
    data = request.json
    user_command = data.get("command", "").lower()

    if "time" in user_command:
        response = get_time()

    elif "date" in user_command:
        response = get_date()

    else:
        response = get_ai_response(user_command)

    return jsonify({"response": response})

# 🎤 Voice command (Backend mic)
@app.route("/voice", methods=["GET"])
def voice():
    command = take_command()
    return jsonify({"command": command})


if __name__ == "__main__":
    app.run(debug=True)
