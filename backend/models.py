from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    college_id = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    mobile = Column(String, nullable=False)
    department = Column(String, nullable=False)
    role = Column(String, nullable=False)
    password_hash = Column(String, nullable=False)
    is_approved = Column(Boolean, default=True)
    allowed_pages = Column(String, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

class PasswordResetToken(Base):
    __tablename__ = "password_reset_tokens"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, index=True, nullable=False)
    token = Column(String, unique=True, index=True, nullable=False)
    expires_at = Column(DateTime, nullable=False)


class Batch(Base):
    __tablename__ = "batches"
    id = Column(Integer, primary_key=True, index=True)
    batch_id = Column(String, unique=True, index=True, nullable=False)
    section = Column(String, default="CSM-I")
    title = Column(String, default="")
    domain = Column(String, default="")
    guide_name = Column(String, default="")
    rolls_json = Column(String, default="[]")
    allocation_status = Column(String, default="Confirmed")

class WeeklySubmission(Base):
    __tablename__ = "weekly_submissions"
    id = Column(Integer, primary_key=True, index=True)
    batch_id = Column(String, index=True, nullable=False)
    week = Column(Integer, nullable=False)
    submitted_by = Column(String, nullable=False)
    date = Column(String, nullable=False)
    work_completed = Column(String, nullable=False)
    challenges = Column(String, default="")
    next_plan = Column(String, nullable=False)
    review_status = Column(String, default="Submitted")
    remarks = Column(String, default="")
