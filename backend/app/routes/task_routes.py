from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database.connection import get_db
from ..schemas import task_schema
from ..services import task_service
from ..utils.auth_helper import get_current_user
from ..models import user_model

router = APIRouter()

@router.post("/", response_model=task_schema.Task)
def create_task(task: task_schema.TaskCreate, db: Session = Depends(get_db), current_user: user_model.User = Depends(get_current_user)):
    return task_service.create_task(db=db, task=task, user_id=current_user.id)

@router.get("/", response_model=List[task_schema.Task])
def read_tasks(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: user_model.User = Depends(get_current_user)):
    tasks = task_service.get_tasks(db, user_id=current_user.id, skip=skip, limit=limit)
    return tasks

@router.put("/{task_id}", response_model=task_schema.Task)
def update_task(task_id: int, task: task_schema.TaskUpdate, db: Session = Depends(get_db), current_user: user_model.User = Depends(get_current_user)):
    db_task = task_service.update_task(db, task_id=task_id, task=task, user_id=current_user.id)
    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task

@router.delete("/{task_id}", response_model=task_schema.Task)
def delete_task(task_id: int, db: Session = Depends(get_db), current_user: user_model.User = Depends(get_current_user)):
    db_task = task_service.delete_task(db, task_id=task_id, user_id=current_user.id)
    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task
