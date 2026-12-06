
import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv()

SMTP_EMAIL = os.getenv("SMTP_EMAIL")
SMTP_APP_PASSWORD = os.getenv("SMTP_APP_PASSWORD")


def send_password_reset_email(
    recipient_email: str,
    reset_link: str,
) -> bool:
    if not SMTP_EMAIL or not SMTP_APP_PASSWORD:
        raise RuntimeError("Email configuration is missing.")

    message = EmailMessage()
    message["Subject"] = "Reset Your Career Placement Assistant Password"
    message["From"] = SMTP_EMAIL
    message["To"] = recipient_email

    message.set_content(
        f"""
Hello,

We received a request to reset your password.

Click the link below to create a new password:

{reset_link}

This link is valid for 30 minutes and can only be used once.

If you did not request a password reset, you can safely ignore this email.

Regards,
Career & Placement Assistant Team
"""
    )

    with smtplib.SMTP("smtp.gmail.com", 587, timeout=20) as server:
        server.starttls()
        server.login(SMTP_EMAIL, SMTP_APP_PASSWORD)
        server.send_message(message)

    return True