from pydantic import BaseModel

class NewProduct(BaseModel): 

   title: str 
   description: str 
   price: float 
   seller_id: str 

 

class Product(BaseModel): 

   product_id: str 
   title: str 
   description: str 
   price: float 
   seller_id: str 