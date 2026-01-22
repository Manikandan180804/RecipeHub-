from pydantic import BaseModel, Field
from typing import Optional, Dict, List

class NutrientsSchema(BaseModel):
    calories: Optional[str] = None
    carbohydrateContent: Optional[str] = None
    cholesterolContent: Optional[str] = None
    fiberContent: Optional[str] = None
    proteinContent: Optional[str] = None
    saturatedFatContent: Optional[str] = None
    sodiumContent: Optional[str] = None
    sugarContent: Optional[str] = None
    fatContent: Optional[str] = None
    unsaturatedFatContent: Optional[str] = None

class RecipeBase(BaseModel):
    contient: Optional[str] = None
    country_state: Optional[str] = None
    cuisine: str
    title: str
    url: Optional[str] = None
    rating: Optional[float] = None
    total_time: Optional[int] = None
    prep_time: Optional[int] = None
    cook_time: Optional[int] = None
    description: Optional[str] = None
    ingredients: Optional[List[str]] = []
    instructions: Optional[List[str]] = []
    nutrients: Optional[Dict] = {}
    serves: Optional[str] = None

class RecipeResponse(RecipeBase):
    id: int

    class Config:
        from_attributes = True

class RecipeListResponse(BaseModel):
    total: int
    page: int
    limit: int
    pages: int
    recipes: List[RecipeResponse]
