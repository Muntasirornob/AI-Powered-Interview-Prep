# company_extractor/extractor.py

import base64
import json
from openai import OpenAI
from config import settings
from pathlib import Path
import os
from fastapi import HTTPException
import logging
import re

MODEL = "gpt-4o"

def load_prompt():
    return """
You are an assistant that extracts structured job application information from screenshots of job postings or confirmation pages.

Input: OCR text from such screenshots.

Your task is to extract the relevant job application information and return it as a **JSON array of job applications**, with the following structure:

[
  {
    "company": "Company name here",
    "role": "Job title",
    "platform": "e.g., LinkedIn, Indeed, Company Website, etc.",
    "date_applied": "YYYY-MM-DD",   // if not known, use today’s date
    "text_snippet": "Short relevant text from the image (optional)"
  }
]

If any field is missing from the image, make a best guess or use defaults. Only return valid JSON — no explanations or formatting.
"""


client = OpenAI(api_key=settings.openai_api_key)

def extract_from_image_bytes(image_bytes: bytes) -> list[dict]:
    """
    Takes raw image bytes, sends to GPT-4 Vision, returns parsed list of job data dicts.
    """
    try:
        encoded_image = base64.b64encode(image_bytes).decode("utf-8")
        logging.info("Image successfully encoded to base64")
    except Exception as e:
        logging.error(f"Error encoding image: {e}")
        raise HTTPException(status_code=500, detail="Error encoding image")

    try:
        logging.info("Sending image to OpenAI for extraction")
        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": load_prompt()},
                {"role": "user", "content": [
                    {"type": "text", "text": "only respond with a valid JSON array."},
                    {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{encoded_image}"}}
                ]}
            ],
            temperature=0
        )
        logging.info("Received response from OpenAI")
        
    except Exception as e:
        logging.error(f"Error communicating with OpenAI: {e}")
        raise HTTPException(status_code=500, detail="Error communicating with OpenAI")

    try:
        content = response.choices[0].message.content
        logging.error(f"Raw GPT response content: {content}")
        print("Raw GPT response content:", content)
    except Exception as e:
        logging.error(f"Error extracting content from response: {e}")
        raise HTTPException(status_code=500, detail="Error extracting content from response")

    try:
        # Remove markdown code block if present
        match = re.search(r"```(?:json)?\s*([\s\S]+?)\s*```", content)
        if match:
            json_str = match.group(1)
        else:
            json_str = content
        parsed = json.loads(json_str)
        logging.info("Successfully parsed JSON from GPT response")
    except json.JSONDecodeError as e:
        logging.error(f"Invalid JSON from GPT: {content}")
        raise HTTPException(status_code=500, detail="Error parsing GPT response as JSON")

    return parsed

