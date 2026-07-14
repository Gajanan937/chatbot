from google import genai

def generate_ai_response(message, api_key, history=[]):
    try:
        # Initialize the new SDK client
        client = genai.Client(api_key=api_key)
        
        # Call the API with gemini-1.5-flash (or 2.0 depending on availability)
        response = client.models.generate_content(
            model='gemini-1.5-flash',
            contents=message
        )
        return response.text
    except Exception as e:
        print(f"Error generating AI response: {e}")
        raise e
