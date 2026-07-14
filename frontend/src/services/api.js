import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const sendChatMessage = async (message, history = []) => {
  const apiKey = localStorage.getItem('gemini_api_key');
  
  if (!apiKey) {
    throw new Error('Please set your Gemini API key in Settings first.');
  }

  try {
    const response = await axios.post(`${API_BASE_URL}/chat`, {
      message,
      history
    }, {
      headers: {
        'X-Gemini-API-Key': apiKey,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
