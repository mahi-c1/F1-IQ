from fastapi import FastAPI, Depends, HTTPException, Response, Cookie
from typing import Annotated
from models import User, UserCreate, SendCodeRequest, VerifyCodeRequest, explainer, SaveUserProgress, UserProgressResponse
from services import create_db_and_tables, get_db_session, create_user, verify_password, verify_code, create_tokens, generate_code, send_email, save_code, get_current_user, save_user_progress, seed_database, load_user_progress, verify_tokens
from sqlmodel import Session, select
from fastapi.security import OAuth2PasswordRequestForm
from contextlib import asynccontextmanager
from sqlalchemy.exc import IntegrityError
import cohere
import os
from dotenv import load_dotenv
from datetime import time

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    seed_database()
    yield

app = FastAPI(lifespan=lifespan)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Your React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SessionDep = Annotated[Session, Depends(get_db_session)]

"""
@app.post('/login/')
def login(session: SessionDep ,form_data: OAuth2PasswordRequestForm = Depends()):
    query = select(User).where(User.username == form_data.username)    
    result = session.exec(query).first()

    if not result:
        raise HTTPException(status_code=400, detail="Invalid username or password")

    if not verify_password(form_data.password, result.password):
        raise HTTPException(status_code=400, detail="Invalid username or password")
    
    token = create_tokens({"sub": result.username})
    print(token)
    return {"access_token": token, "token_type": "bearer"}
"""

@app.post('/login/')
def login(response: Response, session: SessionDep ,form_data: OAuth2PasswordRequestForm = Depends()):
    query = select(User).where(User.username == form_data.username)    
    result = session.exec(query).first()

    if not result:
        raise HTTPException(status_code=400, detail="Invalid username or password")

    if not verify_password(form_data.password, result.password):
        raise HTTPException(status_code=400, detail="Invalid username or password")
    
    token = create_tokens({"sub": result.username})

    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax"
    )

@app.post("/auth/send-verification")
def send_verification(request: SendCodeRequest, session: SessionDep):
        
    try:
        
        #Check if the email already exists in the database
        query = select(User).where(User.email == request.email)
        existing_user = session.exec(query).first()
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already used")
        
        # Generate a verification code and save it to the database
        code = generate_code()
        save_code(session, request.email, code)
        send_email(request.email, code)
        return {"message": "Email Has Been Sent"}
    
    except IntegrityError as e:
        if 'unique constraint' in str(e.orig).lower() and 'email' in (e.orig):
            raise HTTPException(status_code=400, detail=("Email already used"))
        else:
            raise HTTPException(status_code=500, detail="An unexpected error occurred")


"""
@app.get("/auth/verify-token")
def verify_token(token: str = Depends(oauth2_scheme), session: Session = Depends(get_db_session)):
    user = verify_tokens(token, session)
    if not user:
        return {"valid": False}
    return {"valid": True, "user": user.username}
"""

@app.get("/auth/verify-token")
def verify_token(token: str = Cookie(None), session: Session = Depends(get_db_session)):
    if not token:
        raise HTTPException(status_code=404, detail='No token found')
    
    user = verify_tokens(token, session)
    
    if not user:
        return {"valid": False}
    return {"valid": True, "user": user.username}


@app.post("/auth/verify_code")
def verify_code_endpoint(request: VerifyCodeRequest, session: SessionDep):
    success, message = verify_code(session, request.code, request.email)
    if not success:
        raise HTTPException(status_code=400, detail=message)
    return {"message": message}


@app.post('/register')
def register(user: UserCreate):
    try:
        create_user(user)
    except IntegrityError as e:
        if 'unique constraint' in str(e.orig).lower() and 'username' in str(e.orig).lower():
            raise HTTPException(status_code=422, details='Username already exists')
        elif 'unique constraint' in str(e.orig).lower() and 'email' in str(e.orig).lower():
            raise HTTPException(status_code=422, detail='Email already exists')
        else:
            raise HTTPException(status_code=500, detail="An unexpected error occurred")
        

COHERE_API_KEY = os.getenv('COHERE_API_KEY')



co = cohere.Client(COHERE_API_KEY)



@app.post('/quiz/explain')
def ai_explain(request: explainer):


    prompt = f"""
I have an F1-related question:

Question: {request.question}

I would like your help with the following:
- If my input is unrelated to F1, kindly remind me to stick to F1 topics., and end it there
- Keep your response warm, supportive, beginner-friendly, and under 6 sentences.
"""


    try:
        response = co.chat(
            model="command-r",
            message=prompt,
            temperature=0.7,
            max_tokens=300
        )
    except cohere.CohereRateLimitError:
        time.sleep(2)
        try:
            response = co.chat(
                model="command-r",
                message=prompt,
                temperature=0.7,
                max_tokens=300
            )
        except cohere.CohereRateLimitError:
            raise HTTPException(status_code=422, detail="Rate limit reached.")

    return {
        "feedback": response.text,
    }

@app.get('/loadProgress', response_model=UserProgressResponse)
def load_progress(session: SessionDep, user: User = Depends(get_current_user)):
    print(user)
    progress_dict = load_user_progress(session, user.id)
    return {'topics': progress_dict}

@app.post('/saveProgress')
def save_progress(request: SaveUserProgress, session: SessionDep, user: User = Depends(get_current_user)):
    saveProgress = save_user_progress(session, request, user.id)
    return saveProgress
 

@app.post('/logout')
def logout(response: Response):
    response.delete_cookie('token')
    return {'message: Logged out'}