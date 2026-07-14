from flask import request, jsonify
from ai.llm import generate_ai_response

def chat():
    data = request.json
    api_key = request.headers.get('X-Gemini-API-Key')
    
    if not api_key:
        return jsonify({"error": "Gemini API key is required in headers (X-Gemini-API-Key)."}), 401
        
    message = data.get('message')
    history = data.get('history', [])
    
    if not message:
        return jsonify({"error": "Message is required."}), 400
        
    try:
        reply = generate_ai_response(message, api_key, history)
        return jsonify({"reply": reply})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
