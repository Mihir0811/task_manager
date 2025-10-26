from sqlalchemy.orm import Session
from ..models import task_model
from ..schemas import task_schema

def create_task(db: Session, task: task_schema.TaskCreate, user_id: int):
    db_task = task_model.Task(**task.dict(), owner_id=user_id)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def get_tasks(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(task_model.Task).filter(task_model.Task.owner_id == user_id).offset(skip).limit(limit).all()

def update_task(db: Session, task_id: int, task: task_schema.TaskUpdate, user_id: int):
    db_task = db.query(task_model.Task).filter(task_model.Task.id == task_id, task_model.Task.owner_id == user_id).first()
    if db_task:
        for key, value in task.dict().items():
            setattr(db_task, key, value)
        db.commit()
        db.refresh(db_task)
    return db_task

def delete_task(db: Session, task_id: int, user_id: int):
    db_task = db.query(task_model.Task).filter(task_model.Task.id == task_id, task_model.Task.owner_id == user_id).first()
    if db_task:
        db.delete(db_task)
        db.commit()
    return db_task
