import os
os.environ["PROTOCOL_BUFFERS_PYTHON_IMPLEMENTATION"] = "python"
from flask import Flask, jsonify
from flask_cors import CORS
import os
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS for the frontend port
CORS(app, resources={r"/api/*": {"origins": "*"}})

@app.route('/api')
def home():
    return jsonify({"message": "AI Chatbot API is running."})

# Future blueprint registrations
from routes.chatbot import chatbot_bp
app.register_blueprint(chatbot_bp, url_prefix='/api')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
