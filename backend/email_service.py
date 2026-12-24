import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

load_dotenv()

SMTP_EMAIL = os.getenv("SMTP_EMAIL")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

def send_email(to_email: str, subject: str, body: str):
    if not SMTP_EMAIL or not SMTP_PASSWORD:
        print(f"\n[EMAIL NOT CONFIGURED] To: {to_email} | Subject: {subject}\n{body}\n")
        return False

    msg = MIMEMultipart()
    msg["From"] = SMTP_EMAIL
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.attach(MIMEText(body, "plain"))

    try:
        with smtplib.SMTP("smtp.gmail.com", 587, timeout=15) as server:
            server.ehlo()
            server.starttls()
            server.ehlo()
            server.login(SMTP_EMAIL, SMTP_PASSWORD.replace(" ", ""))
            server.send_message(msg)
        print(f"[EMAIL SENT] To: {to_email} | Subject: {subject}")
        return True
    except Exception as e:
        print(f"\n[EMAIL BLOCKED/FAILED] {e}")
        print(f"[EMAIL PREVIEW] To: {to_email} | Subject: {subject}\n{body}\n")
        return False

def send_reset_email(to_email: str, token: str):
    reset_link = f"{FRONTEND_URL}/reset-password?email={to_email}&token={token}"
    subject = "Pwd Reset for PMS Portal"
    body = (
        f"Hello,\n\n"
        f"We received a request to reset your password for the APMS-AI Portal.\n"
        f"Click the link below to set a new password (valid for 30 minutes):\n\n"
        f"{reset_link}\n\n"
        f"If you did not request this, please ignore this email.\n\n"
        f"Thank you for visiting our application,\nAPMS-AI Team, AITAM Tekkali"
    )
    return send_email(to_email, subject, body)

def send_registration_email(to_email: str, username: str, role: str):
    subject = "Welcome to APMS-AI PMS Portal"
    body = (
        f"Hello {username},\n\n"
        f"Thanks for your enrollment in the PMS portal as {role}.\n"
        f"You can now log in at {FRONTEND_URL}/login using your username and password.\n\n"
        f"APMS-AI Team, AITAM Tekkali"
    )
    return send_email(to_email, subject, body)
