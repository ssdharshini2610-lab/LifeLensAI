
import os
import json
import traceback
from pathlib import Path

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai

# Load API key from the project root .env file
BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError(
        "GEMINI_API_KEY is missing. Check your root .env file."
    )

client = genai.Client(api_key=GEMINI_API_KEY)

app = Flask(__name__)
CORS(app)

MODEL_NAME = "gemini-3.5-flash-lite"


@app.route("/")
def home():
    return "LifeLens AI Backend is running!"


@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.get_json(silent=True) or {}

    problem = data.get("problem", "")
    language = str(data.get("language", "en")).strip().lower()

    if language not in ("en", "ta"):
        language = "en"

    if not isinstance(problem, str) or not problem.strip():
        return jsonify({
            "error": "Please enter your question or task."
        }), 400

    if language == "ta":
        language_instruction = """
RESPONSE LANGUAGE: TAMIL (தமிழ்)

You MUST write every user-facing response value in natural,
clear and grammatically correct Tamil.

Rules:
- Use Tamil script. Never write Tamil using English letters.
- Do not answer in English.
- Do not provide an English translation.
- Keep common technical terms, programming names,
  subject names and app names in English when appropriate.
- Keep numbers, dates, times and proper names accurate.
- JSON property names must remain in English.
- Every text value inside the JSON must be in Tamil.
- Even if the user's question is in English, answer in Tamil.
"""
    else:
        language_instruction = """
RESPONSE LANGUAGE: SIMPLE ENGLISH

Write every response value in clear, natural,
beginner-friendly English.

- Do not switch to Tamil.
- Keep technical terms, dates and proper names accurate.
- JSON property names and text values must be in English.
"""

    prompt = f"""
You are LifeLens AI, a friendly and helpful personal assistant.

{language_instruction}

IMPORTANT RULES:
1. Understand the user's request and supplied information.
2. Give practical and personalized advice.
3. For study plans, include time slots, breaks and revision.
4. For productivity analysis, use the supplied numbers accurately.
5. Never invent user data or achievements.
6. Keep the response easy to understand.
7. Follow the selected language for every response value.

USER REQUEST AND CONTEXT:
{problem.strip()}

Return ONLY valid JSON.
Do not add Markdown or text outside the JSON.

Use exactly this structure:

{{
    "understanding": "Explanation in the selected language",
    "steps": [
        "First practical step",
        "Second practical step",
        "Third practical step",
        "Fourth practical step"
    ],
    "tip": "One useful and encouraging tip"
}}

FINAL LANGUAGE CHECK:
- Tamil selected: all text values must be in Tamil script.
- English selected: all text values must be in English.
- Keep these JSON keys unchanged:
  understanding, steps, tip.
"""

    try:

        ai_response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "temperature": 0.4
            }
        )

        if not ai_response.text:
            raise ValueError("Gemini returned an empty response.")

        result = json.loads(ai_response.text)

        required_keys = ("understanding", "steps", "tip")

        if not all(key in result for key in required_keys):
            raise ValueError("Gemini response is missing required fields.")

        if not isinstance(result["understanding"], str):
            raise ValueError("Invalid understanding response.")

        if not isinstance(result["steps"], list):
            raise ValueError("Invalid steps response.")

        if not all(isinstance(step, str) for step in result["steps"]):
            raise ValueError("Invalid step format.")

        if not isinstance(result["tip"], str):
            raise ValueError("Invalid tip response.")

        return jsonify({
            "language": language,
            "understanding": result["understanding"],
            "steps": result["steps"],
            "tip": result["tip"]
        })

    except Exception as error:

        print("\n========== LIFELENS AI ERROR ==========")
        traceback.print_exc()
        print("=======================================\n")

        return jsonify({
            "error": "The AI could not generate a response. Please try again.",
            "error_type": type(error).__name__
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True,
        use_reloader=False
    )
