from pydantic import BaseModel, Field, field_validator, model_validator, EmailStr
import re
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Dict

"""
The classes below will house all my pydantic request bodies!!
"""
class UserCreate(BaseModel):
    email: EmailStr = Field(...)
    username: str = Field(..., min_length=3, pattern=r'^\w+$', description="A name a user chooses", example="mahi_c123")
    password: str = Field(..., min_length=8, max_length=25, description="password which user creates when first registering", example="Sxtu5678)@")
    confirm_password: str = Field(..., min_length=8, max_length=25, description="password which user creates again in order to confirm the correct password the user intends to use is being inputted", example="Sxtu5678)@")

    @field_validator('password')
    def password_validator(cls, value):
        if not re.search(r'[A-Z]', value):
            raise ValueError("Password must contain at least 1 uppercase letter")
        if not re.search(r'\d', value):
            raise ValueError("Password must contain at least 1 digit")
        if not re.search(r'[!@£$%^&*()<>:{}#,.]', value):
            raise ValueError("Password must contain at least 1 special character")
        return value
    
    @model_validator(mode='after')
    def match_passwords(cls, values):
        if values.password != values.confirm_password:
            raise ValueError("Passwords do not match each other")
        return values
    
class SendCodeRequest(BaseModel):
    email: EmailStr

class VerifyCodeRequest(BaseModel):
    email: EmailStr
    code: str

class explainer(BaseModel):
    question: str

class SaveUserProgress(BaseModel):
    topic_id : int
    subtopic_id: str
    subtopic_progress: int





"""
The classes below will house all used response bodies!!
"""

class TopicProgress(BaseModel):
    topic_progress: int
    subtopics: Dict[str, int]  # subtopic_id -> subtopic_progress

class UserProgressResponse(BaseModel):
    topics: Dict[int, TopicProgress]  # topic_id -> TopicProgress

class SubtopicProgress(BaseModel):
    topic_progress: int
    subtopics: dict[str, int]

class TopicsResponse(BaseModel):
    topics: dict[int, SubtopicProgress]




"""
The classes below will house all my databases table creations!!
"""
from sqlmodel import SQLModel, Field, Relationship

class User(SQLModel, table=True):
    id: int = Field(default=None, primary_key=True)
    email: str = Field(unique=True)
    username: str = Field(unique=True)
    password: str  # store hashed password

    #relationships
    course_progress: List["UserCourseProgress"] = Relationship(back_populates="user")
    subtopic_progress: List["UserSubtopicProgress"] = Relationship(back_populates="user")

class EmailVerification(SQLModel, table=True):
    email: str = Field(primary_key=True, foreign_key="user.email", unique=True)
    code: int = Field(index=True, nullable=False)
    expiry_time: datetime = Field(index=True, nullable=False)

class Topic(SQLModel, table=True):
    id: int = Field(primary_key=True)
    title: str

    #relationships
    subtopic: List["Subtopic"] = Relationship(back_populates='topic')
    course_progress: List["UserCourseProgress"] = Relationship(back_populates='topic')


class Subtopic(SQLModel, table=True):
    id: str = Field(primary_key=True)
    title: str
    topic_id: int = Field(foreign_key='topic.id')

    #relationships
    topic: Optional["Topic"] = Relationship(back_populates='subtopic')
    subtopic_progress: List["UserSubtopicProgress"] = Relationship(back_populates='subtopic')


class UserCourseProgress(SQLModel, table=True):
    user_id: int = Field(foreign_key="user.id", primary_key=True)
    topic_id: int = Field(foreign_key="topic.id", primary_key=True)
    topic_progress: int = Field(default=0)

    #relationships
    user: Optional["User"] = Relationship(back_populates='course_progress')
    topic: Optional["Topic"] = Relationship(back_populates='course_progress')

class UserSubtopicProgress(SQLModel, table=True):
    user_id: int = Field(foreign_key="user.id", primary_key=True)
    topic_id: int 
    subtopic_id: str = Field(foreign_key="subtopic.id", primary_key=True)
    subtopic_progress: int = Field(default=0)

    #relationships
    user: Optional["User"] = Relationship(back_populates='subtopic_progress')
    subtopic: Optional["Subtopic"] = Relationship(back_populates='subtopic_progress')


