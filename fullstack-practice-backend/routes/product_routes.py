from fastapi import APIRouter, HTTPException
from models.product_models import NewProduct, Product

from bson import ObjectId 
from bson.errors import InvalidId # Occurs when converting invalid ID format
from pymongo.errors import PyMongoError # Generic error for MongoDB

from database import products

product_router = APIRouter()

@product_router.get("/")
def test_product_router():
    return {"status": "works"}


@product_router.post("/add_product", response_model=Product)
def add_product(form: NewProduct):

    product_data = form.model_dump()

    try:
        product_data["seller_id"] = ObjectId(form.seller_id)

    except InvalidId:
        raise HTTPException(status_code=422, detail="Invalid seller ID")

    try:
        inserted = products.insert_one(product_data)

    except PyMongoError:
        raise HTTPException(status_code=500, detail="Something went wrong with the database")

    return Product(
        product_id=str(inserted.inserted_id),
        title=form.title,
        description=form.description,
        price=form.price,
        seller_id=form.seller_id
    )