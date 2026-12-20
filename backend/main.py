import re
import secrets
from datetime import datetime, timedelta
from typing import List
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session
from passlib.context import CryptContext

from database import engine, Base, get_db, SessionLocal
from models import User, PasswordResetToken
from email_service import send_registration_email, send_reset_email

Base.metadata.create_all(bind=engine)

app = FastAPI(title="APMS-AI Portal Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

ALL_PAGES = [
    "/student",
    "/guide",
    "/hod-coordinator",
    "/principal-director",
    "/exam-cell",
    "/rd-iqac",
]

def default_pages_for_role(role: str) -> str:
    mapping = {
        "Student": ["/student"],
        "Guide": ["/guide"],
        "Coordinator": ["/hod-coordinator"],
        "HOD": ["/hod-coordinator", "/guide"],
        "Principal": ["/principal-director"],
        "Director": ["/principal-director"],
        "Exam Cell": ["/exam-cell"],
        "R&D Dean": ["/rd-iqac"],
        "IQAC": ["/rd-iqac"],
        "Super Admin": ALL_PAGES + ["/super-admin"],
    }
    return ",".join(mapping.get(role, []))

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def validate_password_rules(password: str):
    if not (8 <= len(password) <= 20):
        raise HTTPException(status_code=400, detail="Password must be 8-20 characters long.")
    if not re.search(r"[A-Z]", password):
        raise HTTPException(status_code=400, detail="Password must include at least 1 uppercase letter.")
    if not re.search(r"[a-z]", password):
        raise HTTPException(status_code=400, detail="Password must include at least 1 lowercase letter.")
    if not re.search(r"\d", password):
        raise HTTPException(status_code=400, detail="Password must include at least 1 number.")
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>_\-]", password):
        raise HTTPException(status_code=400, detail="Password must include at least 1 special character.")

def seed_super_admin():
    db = SessionLocal()
    try:
        if not db.query(User).filter(User.role == "Super Admin").first():
            db.add(User(
                username="superadmin",
                first_name="Super",
                last_name="Admin",
                college_id="ADMIN001",
                email="anushabattula2006@gmail.com",
                mobile="0000000000",
                department="Administration",
                role="Super Admin",
                password_hash=hash_password("Admin@2026"),
                is_approved=True,
                allowed_pages=default_pages_for_role("Super Admin"),
            ))
            db.commit()
    finally:
        db.close()

seed_super_admin()

class RegisterRequest(BaseModel):
    username: str
    first_name: str
    last_name: str
    college_id: str
    email: EmailStr
    password: str
    confirm_password: str
    mobile: str
    department: str
    role: str

class LoginRequest(BaseModel):
    username: str
    password: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    email: EmailStr
    token: str
    new_password: str
    confirm_password: str

class UpdateAccessRequest(BaseModel):
    is_approved: bool
    allowed_pages: List[str]

@app.get("/")
def root():
    return {"status": "APMS-AI Portal Backend Running"}

@app.post("/api/register")
def register_user(req: RegisterRequest, db: Session = Depends(get_db)):
    if req.role.strip().lower() == "super admin":
        raise HTTPException(status_code=403, detail="Cannot register as Super Admin.")
    if req.password != req.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match.")
    validate_password_rules(req.password)
    if db.query(User).filter(User.username == req.username.strip()).first():
        raise HTTPException(status_code=400, detail="Username already exists.")
    if db.query(User).filter(User.email == req.email.strip().lower()).first():
        raise HTTPException(status_code=400, detail="Email ID already registered.")
    if db.query(User).filter(User.college_id == req.college_id.strip()).first():
        raise HTTPException(status_code=400, detail="College ID already registered.")

    role_clean = req.role.strip()
    user = User(
        username=req.username.strip(),
        first_name=req.first_name.strip(),
        last_name=req.last_name.strip(),
        college_id=req.college_id.strip(),
        email=req.email.strip().lower(),
        mobile=req.mobile.strip(),
        department=req.department.strip(),
        role=role_clean,
        password_hash=hash_password(req.password),
        is_approved=True,
        allowed_pages=default_pages_for_role(role_clean),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    send_registration_email(user.email, user.username, user.role)
    return {"message": "Successfully registered.", "username": user.username, "role": user.role}

@app.post("/api/login")
def login_user(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == req.username.strip()).first()
    if not user or not verify_password(req.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid username or password.")
    if not user.is_approved:
        raise HTTPException(status_code=403, detail="Your account is blocked/pending Super Admin approval.")
    pages = [p for p in (user.allowed_pages or "").split(",") if p]
    return {
        "id": user.id,
        "username": user.username,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "college_id": user.college_id,
        "email": user.email,
        "department": user.department,
        "role": user.role,
        "is_approved": user.is_approved,
        "allowed_pages": pages,
    }

@app.post("/api/forgot-password")
def forgot_password(req: ForgotPasswordRequest, db: Session = Depends(get_db)):
    email = req.email.strip().lower()
    if not db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=404, detail="No account found with this Email ID.")
    token = secrets.token_urlsafe(24)
    db.query(PasswordResetToken).filter(PasswordResetToken.email == email).delete()
    db.add(PasswordResetToken(email=email, token=token, expires_at=datetime.utcnow() + timedelta(minutes=30)))
    db.commit()
    send_reset_email(email, token)
    return {"message": "Password reset email sent."}

@app.post("/api/reset-password")
def reset_password(req: ResetPasswordRequest, db: Session = Depends(get_db)):
    if req.new_password != req.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match.")
    validate_password_rules(req.new_password)
    email = req.email.strip().lower()
    record = db.query(PasswordResetToken).filter(
        PasswordResetToken.email == email,
        PasswordResetToken.token == req.token
    ).first()
    if not record or record.expires_at < datetime.utcnow():
        raise HTTPException(status_code=400, detail="Invalid or expired reset link.")
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")
    user.password_hash = hash_password(req.new_password)
    db.delete(record)
    db.commit()
    return {"message": "Password changed successfully."}

@app.get("/api/admin/users")
def list_users(db: Session = Depends(get_db)):
    users = db.query(User).order_by(User.created_at.desc()).all()
    return [
        {
            "id": u.id,
            "username": u.username,
            "name": f"{u.first_name} {u.last_name}",
            "college_id": u.college_id,
            "email": u.email,
            "mobile": u.mobile,
            "department": u.department,
            "role": u.role,
            "is_approved": u.is_approved,
            "allowed_pages": [p for p in (u.allowed_pages or "").split(",") if p],
        }
        for u in users
    ]

@app.put("/api/admin/users/{user_id}/access")
def update_user_access(user_id: int, req: UpdateAccessRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")
    if user.role == "Super Admin":
        raise HTTPException(status_code=400, detail="Cannot modify Super Admin access.")
    user.is_approved = req.is_approved
    user.allowed_pages = ",".join(req.allowed_pages)
    db.commit()
    return {"message": f"Updated access permissions for {user.username}."}

@app.delete("/api/admin/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")
    if user.role == "Super Admin":
        raise HTTPException(status_code=400, detail="Cannot delete Super Admin account.")
    db.delete(user)
    db.commit()
    return {"message": f"User {user.username} deleted."}


@app.get("/api/me/{user_id}")
def get_current_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "id": user.id,
        "username": user.username,
        "name": f"{user.first_name} {user.last_name}".strip(),
        "college_id": user.college_id,
        "email": user.email,
        "mobile": user.mobile,
        "department": user.department,
        "role": user.role,
        "is_approved": getattr(user, "is_approved", True),
        "allowed_pages": getattr(user, "allowed_pages", []) if isinstance(getattr(user, "allowed_pages", []), list) else [],
    }
