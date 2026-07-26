from models import UserCreate, User, EmailVerification, Topic, Subtopic, UserCourseProgress, UserSubtopicProgress, SaveUserProgress
from sqlmodel import SQLModel, create_engine, Session, select
from dotenv import load_dotenv
from fastapi import Depends, HTTPException, status, Cookie
from fastapi.security import OAuth2PasswordBearer
from collections import defaultdict
import json

load_dotenv()

#storing users in database safely
from passlib.context import CryptContext
import os

#login logic of verifying users, creating tokens
from jose import jwt, JWTError
from datetime import datetime, timedelta, timezone


#the url of mySQL database for the logins
sql_file_name = "database.db"
sqlite_link = "sqlite:///database.db"

connect_args = {'check_same_thread': False}
engine = create_engine(sqlite_link, connect_args=connect_args)


def populate_topics_and_subtopics(data, session):
    topics_data = data['topics']

    for topic_entry in topics_data:
        topic_id = topic_entry['id']
        topic_title = topic_entry['topic']

        topic = Topic(id=topic_id, title=topic_title)
        session.add(topic)

        for sub in topic_entry.get('subtopics', []):
            subtopic_id = sub['id']
            subtopic_title = sub['title']

            subtopic = Subtopic(id=subtopic_id, title=subtopic_title, topic_id=topic_id)
            session.add(subtopic)
    
    session.commit()


def json_data(filename: str):
    with open(filename, 'r') as f:
        data = json.load(f)
    return data
    


def create_db_and_tables(): 
    SQLModel.metadata.create_all(engine)

def seed_database():
    data = json_data('topic_details.json')
    with Session(engine) as session:
        existing = session.exec(select(Topic)).all()
        if existing:
            return
        
        populate_topics_and_subtopics(data, session)

def get_db_session():
    with Session(engine) as session:
        yield session 


#storing users in database safely
pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto')

def hash_passwords(password: str):
    return pwd_context.hash(password)

def create_user(user: UserCreate):
    hashed_password = hash_passwords(user.password)
    user = User(email=user.email, username=user.username, password=hashed_password)

    with Session(engine) as session:
        session.add(user)
        session.commit()
        session.refresh(user)


#login logic of verifying users, creating tokens


SECRET_KEY=os.getenv("SECRET_KEY")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 120))
ALGORITHM="HS256"

EMAIL_PASS = os.getenv("EMAIL_PASS")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


def create_tokens(data: dict, expires_delta: timedelta | None = None):
    encoded_data = data.copy()
    
    expiry_time = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    encoded_data.update({"exp": expiry_time})

    if "sub" not in encoded_data:
        raise ValueError("Token data must include 'sub' (e.g., username or user_id)")

    return jwt.encode(encoded_data, SECRET_KEY, algorithm=ALGORITHM)


def verify_tokens(token: str, session: Session):
    try:
        #the jwt token split into header, payload, signature - payload contains out actual data like username
        payload = jwt.decode(token, SECRET_KEY, algorithms=ALGORITHM)
        username: str = payload.get("sub")
        if username is None:
            return None
    except JWTError:
        return None
    
    user = session.exec(select(User).where(User.username == username)).first()
    return user



def get_current_user(token: str = Cookie(None), session: Session = Depends(get_db_session)):
    if not token:
        raise HTTPException(status_code=404, detail='No token found')
    
    user = verify_tokens(token, session)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )
    return user


import random

def generate_code():
    return str(random.randint(100000, 999999))


def send_email(to_email: str, code: str):
    import smtplib
    from email.mime.text import MIMEText


    email = 'mahichowdhury9078@gmail.com'
    email_pass = EMAIL_PASS

    html_content = f"""
    <html>
        <head>
            <style>
                body {{
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    margin: 0;
                    padding: 0;
                }}
                .container {{
                    max-width: 600px;
                    margin: 40px auto;
                    background-color: #ffffff;
                    padding: 30px;
                    border-radius: 8px;
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                    text-align: center;
                }}
                h2 {{
                    color: #333333;
                    text-align: center;
                }}
                p {{
                    font-size: 16px;
                    color: #555555;
                    text-align: center;
                }}
                .code {{
                    font-size: 24px;
                    font-weight: bold;
                    color: #007BFF;
                    background-color: #e6f0ff;
                    padding: 10px 20px;
                    border-radius: 6px;
                    display: inline-block;
                    margin-top: 20px;
                }}
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Email Verification</h2>
                <p>Please use the code below to verify your email address:</p>
                <div class="code">{code}</div>
            </div>
        </body>
    </html>
    """


    message = MIMEText(html_content, "html")
    message["Subject"] = "F1-IQ: Verify Your Email Address"
    message["From"] = email
    message["To"] = to_email


    server = smtplib.SMTP('smtp.gmail.com', 587)
    server.starttls()
    server.login(email, email_pass)
    server.sendmail(message["From"], message["To"], message.as_string())
    server.quit()







def save_code(db: Session, email: str, code: str):
    # Calculate expiry as naive UTC datetime (no tzinfo)
    expiry = datetime.now(timezone.utc) + timedelta(minutes=10)

    query = select(EmailVerification).where(EmailVerification.email == email)
    results = db.exec(query).first()

    if results:
        results.code = code
        results.expiry_time = expiry
    else:
        results = EmailVerification(email=email, code=code, expiry_time=expiry)
        db.add(results)
    
    db.commit()


def verify_code(db: Session, code_received: str, email: str):
    query = select(EmailVerification).where(EmailVerification.email == email)
    results = db.exec(query).first()

    if not results:
        return False, "No verification code found for this email"
    if str(results.code) != code_received:
        return False, "Incorrect code"
    if results.expiry_time.replace(tzinfo=timezone.utc) < datetime.now(timezone.utc):
        return False, "Code has expired"
    return True, "Verified!"



def get_user_id(db: Session, username: str):
    query = select(User).where(User.username == username)
    results = db.exec(query).first()

    if not results:
        raise HTTPException(status_code=404, detail='This username doesnt exists')
    
    return results.id


from sqlalchemy import and_

#all study course functions below
def load_user_progress(db: Session, user_id: int):
    
    if not user_id:
        raise HTTPException(status_code=404, detail='No user found')    

    statement = (
        select(Topic, UserCourseProgress, Subtopic, UserSubtopicProgress)
        .join(UserCourseProgress, UserCourseProgress.topic_id == Topic.id)
        .join(Subtopic, Subtopic.topic_id == Topic.id)
        .outerjoin(
            UserSubtopicProgress,
            and_(
                UserSubtopicProgress.subtopic_id == Subtopic.id,
                UserSubtopicProgress.user_id == user_id
            )
        )
        .where(UserCourseProgress.user_id == user_id)
    )


    results = db.exec(statement).all()

    progress_dict = defaultdict(lambda: {'topic_progress': 0, 'subtopics': {}})
    
    for topic, course_progress, subtopic, user_subtopic_progress in results:
    
        #topic-progress level
        progress_dict[topic.id]['topic_progress'] = course_progress.topic_progress

        #subtopic-progress level

        subtopic_progress = user_subtopic_progress.subtopic_progress if user_subtopic_progress else 0
        progress_dict[topic.id]['subtopics'][subtopic.id] = subtopic_progress
    
    return dict(progress_dict)




def save_user_progress(db: Session, request: SaveUserProgress, user_id: int):
    
    
    #validates user id exists in database
    if not user_id:
        raise HTTPException(status_code=404, detail="User not found")


    #fetching attribute provided in request
    topic_id = request.topic_id
    subtopic_id = request.subtopic_id
    subtopic_progress = request.subtopic_progress
    
    #upserting (inserting or updating) subtopic progress in database
    existing_subtopic = db.exec(
        select(UserSubtopicProgress)
        .where(UserSubtopicProgress.user_id == user_id)
        .where(UserSubtopicProgress.subtopic_id == subtopic_id)
    ).first()
    
    if existing_subtopic:
        existing_subtopic.subtopic_progress = subtopic_progress
    else:
        db.add(UserSubtopicProgress(
            user_id=user_id,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            subtopic_progress=subtopic_progress
        ))
    
    #recalculating topic progress given subtopic progresses of each subtopic
    subtopic_ids = db.exec(select(Subtopic).where(Subtopic.topic_id == topic_id)).all()
    progresses = db.exec(select(UserSubtopicProgress)
                         .where(UserSubtopicProgress.user_id == user_id)
                         .where(UserSubtopicProgress.subtopic_id.in_([s.id for s in subtopic_ids]))
                         ).all()
    topic_progress = sum(p.subtopic_progress for p in progresses) // len(subtopic_ids) if subtopic_ids else 0


    #upserting topic progress
    existing_topic = db.get(UserCourseProgress, (user_id, topic_id))
    if existing_topic:
        existing_topic.topic_progress = topic_progress
    else:
        db.add(UserCourseProgress(
            user_id=user_id,
            topic_id=topic_id,
            topic_progress=topic_progress
        ))
    
    db.commit()
    return {"subtopic_progress": subtopic_progress, "topic_progress": topic_progress}


