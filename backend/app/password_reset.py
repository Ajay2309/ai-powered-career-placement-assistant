
import hashlib
import logging
import os
import secrets
from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db
from app.email_service import send_password_reset_email
from app.security import hash_password

router = APIRouter(tags=["Password Reset"])

logger = logging.getLogger(__name__)

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173",
)


def hash_reset_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


@router.post("/forgot-password")
def forgot_password(
    request: schemas.ForgotPasswordRequest,
    db: Session = Depends(get_db),
):
    generic_response = {
        "message": (
            "If an account exists with this email, "
            "a password reset link will be sent."
        )
    }

    student = (
        db.query(models.Student)
        .filter(models.Student.email == request.email)
        .first()
    )

    # Always return the same response for unknown email addresses.
    if not student:
        return generic_response

    now = datetime.utcnow()

    try:
        # Invalidate previous unused reset tokens.
        db.query(models.PasswordResetToken).filter(
            models.PasswordResetToken.student_id == student.id,
            models.PasswordResetToken.used_at.is_(None),
        ).update(
            {"used_at": now},
            synchronize_session=False,
        )

        # Generate a secure random token.
        raw_token = secrets.token_urlsafe(32)
        token_hash = hash_reset_token(raw_token)

        reset_record = models.PasswordResetToken(
            student_id=student.id,
            token_hash=token_hash,
            expires_at=now + timedelta(minutes=30),
        )

        db.add(reset_record)
        db.commit()

        reset_link = (
            f"{FRONTEND_URL.rstrip('/')}"
            f"/reset-password?token={raw_token}"
        )

        try:
            send_password_reset_email(
                student.email,
                reset_link,
            )
        except Exception:
            logger.exception("Password reset email could not be sent.")

            # Invalidate the token if email delivery fails.
            reset_record.used_at = datetime.utcnow()
            db.commit()

    except Exception:
        db.rollback()
        logger.exception("Password reset request failed.")

    return generic_response


@router.post("/reset-password")
def reset_password(
    request: schemas.ResetPasswordRequest,
    db: Session = Depends(get_db),
):
    token_hash = hash_reset_token(request.token)

    reset_record = (
        db.query(models.PasswordResetToken)
        .filter(
            models.PasswordResetToken.token_hash == token_hash,
            models.PasswordResetToken.used_at.is_(None),
            models.PasswordResetToken.expires_at > datetime.utcnow(),
        )
        .first()
    )

    if not reset_record:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This reset link is invalid or has expired. Please request a new one.",
        )

    student = (
        db.query(models.Student)
        .filter(models.Student.id == reset_record.student_id)
        .first()
    )

    if not student:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This reset link is invalid or has expired. Please request a new one.",
        )

    try:
        student.password_hash = hash_password(request.new_password)
        reset_record.used_at = datetime.utcnow()

        # Invalidate every other outstanding reset token for this student.
        db.query(models.PasswordResetToken).filter(
            models.PasswordResetToken.student_id == student.id,
            models.PasswordResetToken.id != reset_record.id,
            models.PasswordResetToken.used_at.is_(None),
        ).update(
            {"used_at": datetime.utcnow()},
            synchronize_session=False,
        )

        db.commit()

    except Exception:
        db.rollback()
        logger.exception("Password reset could not be completed.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to reset password. Please try again.",
        )

    return {
        "message": "Password reset successful. You can now log in with your new password."
    }
