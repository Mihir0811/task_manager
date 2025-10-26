from sqlalchemy.orm import Session
from ..models import user_model
from ..schemas import user_schema
from ..core.security import get_password_hash, verify_password, create_access_token, create_refresh_token
from datetime import timedelta

def create_user(db: Session, user: user_schema.UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = user_model.User(username=user.username, email=user.email, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def login_for_access_token(db: Session, user_in: user_schema.UserLogin):
    user = db.query(user_model.User).filter(user_model.User.email == user_in.email).first()
    if not user or not verify_password(user_in.password, user.hashed_password):
        return False
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    refresh_token = create_refresh_token(data={"sub": user.username})
    return {"access_token": access_token, "refresh_token": refresh_token, "token_type": "bearer"}
