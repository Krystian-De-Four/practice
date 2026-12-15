import json

from fastapi import APIRouter, HTTPException

from database import users
from models.auth_models import LoginForm, RegisterForm, AuthResponse

from pymongo.errors import DuplicateKeyError

from security import hash_password, verify_password

# name this something sensible, usually same as name of the file
auth_router = APIRouter()


@auth_router.get("/")
def test_auth_router():
    return {"status": "works"}


@auth_router.post("/register", response_model=AuthResponse)
def register_user(form: RegisterForm):

    try:
        inserted = users.insert_one(
            {
                "email": form.email,
                "password": hash_password(form.password),
                "account_type": form.account_type,
            }
        )
    except DuplicateKeyError:
        raise HTTPException(status_code=409, detail="Account already exists")

    return AuthResponse(email=form.email, account_type=form.account_type, user_id=str(inserted.inserted_id))


@auth_router.post("/login")
def login(form: LoginForm):

    found_user = users.find_one({"email": form.email})

    if found_user == None:
        raise HTTPException(status_code=404, detail="invalid credentials")

    if verify_password(form.password, found_user["password"]) == False:
        raise HTTPException(status_code=404, detail="invalid credentials")

    return AuthResponse(
        email=found_user["email"], account_type=found_user["account_type"], user_id=str(found_user["_id"])
    )
