from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI
from fastapi.responses import StreamingResponse
import cv2
import time

import firebase_admin
from firebase_admin import credentials
from firebase_admin import firestore

import os
import re


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise RuntimeError("OPENAI_API_KEY is not set")


# =========================================================
# OPENAI
# =========================================================

client = OpenAI(api_key=api_key)


# =========================================================
# FIREBASE ADMIN
# =========================================================

firebase_credentials = os.getenv(
    "GOOGLE_APPLICATION_CREDENTIALS",
    "serviceAccountKey.json"
)

if not os.path.exists(firebase_credentials):
    raise RuntimeError(
        f"Firebase service account file not found: {firebase_credentials}"
    )


if not firebase_admin._apps:
    cred = credentials.Certificate(firebase_credentials)
    firebase_admin.initialize_app(cred)


db = firestore.client()


# =========================================================
# FASTAPI
# =========================================================

app = FastAPI()


# =========================================================
# REQUEST MODEL
# =========================================================

class ChatRequest(BaseModel):
    message: str


# =========================================================
# DEVICE CONFIGURATION
# =========================================================

DEVICES = {
    # Light
    "living room light": "livingRoomLight",
    "livingroom light": "livingRoomLight",
    "living room": "livingRoomLight",
    "light": "livingRoomLight",

    # AC
    "bedroom ac": "bedroomAc",
    "bedroom air conditioner": "bedroomAc",
    "bedroom air conditioning": "bedroomAc",
    "air conditioner": "bedroomAc",
    "air conditioning": "bedroomAc",
    "ac": "bedroomAc",

    # Fan
    "kitchen fan": "kitchenFan",
    "kitchenfan": "kitchenFan",
    "fan": "kitchenFan",

    # Door
    "main door": "mainDoor",
    "maindoor": "mainDoor",
    "door": "mainDoor",
}


# =========================================================
# FIND DEVICE
# =========================================================

def find_device(user_message: str):

    message = user_message.lower().strip()

    # Longest names first
    device_names = sorted(
        DEVICES.keys(),
        key=len,
        reverse=True
    )

    for device_name in device_names:

        if device_name in message:

            return DEVICES[device_name]

    return None


# =========================================================
# DETECT ACTION
# =========================================================

def detect_action(user_message: str):

    message = user_message.lower().strip()

    # Turn ON
    on_patterns = [
        r"\bturn on\b",
        r"\bswitch on\b",
        r"\bswitch on\b",
        r"\bstart\b",
        r"\bactivate\b",
        r"\benable\b",
        r"\bopen\b",
        r"\bunlock\b",
    ]

    # Turn OFF
    off_patterns = [
        r"\bturn off\b",
        r"\bswitch off\b",
        r"\bstop\b",
        r"\bdeactivate\b",
        r"\bdisable\b",
        r"\bclose\b",
        r"\block\b",
    ]

    for pattern in on_patterns:

        if re.search(pattern, message):

            return True

    for pattern in off_patterns:

        if re.search(pattern, message):

            return False

    return None


# =========================================================
# CONTROL SMART HOME DEVICE
# =========================================================

def control_device(device_id: str, status: bool):

    device_ref = db.collection("devices").document(device_id)

    device_snapshot = device_ref.get()

    if not device_snapshot.exists:
        raise Exception(
            f"Device '{device_id}' does not exist in Firestore."
        )

    # Individual device ka status
    device_ref.set(
        {
            "status": status
        },
        merge=True
    )

    # Dashboard ke "home" document ke fields
    home_field_map = {
        "livingRoomLight": "light",
        "bedroomAc": "ac",
        "kitchenFan": "fan",
        "mainDoor": "door",
    }

    home_field = home_field_map.get(device_id)

    if home_field:
        db.collection("devices").document("home").set(
            {
                home_field: status
            },
            merge=True
        )

    return device_id


# =========================================================
# HOME
# =========================================================

@app.get("/")
def home():

    return {
        "message": "Smart Home AI Backend is running 🤖"
    }


# =========================================================
# CHAT
# =========================================================

@app.post("/chat")
def chat(request: ChatRequest):

    try:

        user_message = request.message.strip()

        if not user_message:

            raise HTTPException(
                status_code=400,
                detail="Message cannot be empty"
            )

        print("--------------------------------")
        print("User message:", user_message)


        # =================================================
        # SMART HOME COMMAND DETECTION
        # =================================================

        device_id = find_device(user_message)

        action = detect_action(user_message)


        # =================================================
        # DEVICE COMMAND
        # =================================================

        if device_id is not None and action is not None:

            control_device(
                device_id,
                action
            )

            if action:

                reply = f"✅ {device_id} has been turned ON."

            else:

                reply = f"✅ {device_id} has been turned OFF."


            print("Device:", device_id)
            print("Status:", action)
            print("AI reply:", reply)

            return {
                "reply": reply,
                "device": device_id,
                "status": action
            }


        # =================================================
        # GENERAL AI QUESTION
        # =================================================

        response = client.responses.create(

            model="gpt-6-luna",

            instructions=(
                "You are Smart Home AI, a helpful and friendly "
                "AI assistant for a Smart Home Automation application. "

                "Answer clearly and naturally. "

                "You can answer general questions and smart-home "
                "related questions. "

                "If the user asks a general question, answer normally. "

                "Keep simple questions concise."
            ),

            input=user_message
        )


        reply = response.output_text

        print("AI reply:", reply)


        return {
            "reply": reply
        }


    except HTTPException:

        raise


    except Exception as error:

        print("================================")
        print("BACKEND ERROR:")
        print(error)
        print("================================")


        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
# =========================================================
# VOICE TRANSCRIPTION
# =========================================================

@app.post("/transcribe")
async def transcribe(file: UploadFile = File(...)):
    try:
        print("--------------------------------")
        print("Voice file received:", file.filename)
        print("Content type:", file.content_type)

        audio_data = await file.read()

        if not audio_data:
            raise HTTPException(
                status_code=400,
                detail="Audio file is empty."
            )

        transcription = client.audio.transcriptions.create(
            model="gpt-4o-transcribe",
            file=(
                file.filename or "voice.m4a",
                audio_data,
                file.content_type or "audio/m4a",
            ),
        )

        text = transcription.text.strip()

        print("Transcribed text:", text)

        if not text:
            raise HTTPException(
                status_code=400,
                detail="Could not understand the audio."
            )

        return {
            "text": text
        }

    except HTTPException:
        raise

    except Exception as error:
        print("================================")
        print("TRANSCRIPTION ERROR:")
        print(error)
        print("================================")

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
    # ==========================================
# SMART HOME LIVE CAMERA
# ==========================================

def generate_frames(camera):
    try:
        while True:
            success, frame = camera.read()

            if not success:
                break

            ret, buffer = cv2.imencode(
                ".jpg",
                frame,
                [int(cv2.IMWRITE_JPEG_QUALITY), 80]
            )

            if not ret:
                continue

            frame_bytes = buffer.tobytes()

            yield (
                b"--frame\r\n"
                b"Content-Type: image/jpeg\r\n\r\n"
                + frame_bytes
                + b"\r\n"
            )

    finally:
        camera.release()


@app.get("/camera/stream")
def camera_stream():
    camera = cv2.VideoCapture(0, cv2.CAP_DSHOW)

    if not camera.isOpened():
        camera.release()
        raise HTTPException(
            status_code=503,
            detail="Laptop webcam could not be opened"
        )

    camera.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
    camera.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)

    return StreamingResponse(
        generate_frames(camera),
        media_type="multipart/x-mixed-replace; boundary=frame"
    )