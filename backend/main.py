from fastapi import FastAPI, Depends, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import Optional
import os
from dotenv import load_dotenv
import math
import re

from database import engine, get_db, Base
from models import Recipe
from schemas import RecipeResponse, RecipeListResponse
import crud

load_dotenv()
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Recipe API",
    description="API for managing and searching recipes",
    version="1.0.0"
)

origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def parse_filter(value: str):
    if not value:
        return None
    match = re.match(r'^(<=|>=|<|>|=)(\d+\.?\d*)$', value)
    if match:
        operator = match.group(1)
        number = float(match.group(2))
        return (operator, number)
    try:
        return ("=", float(value))
    except ValueError:
        return None

@app.get("/")
def read_root():
    """Root endpoint."""
    return {
        "message": "Recipe API",
        "docs": "/docs",
        "endpoints": {
            "recipes": "/api/recipes",
            "search": "/api/recipes/search"
        }
    }

@app.get("/api/recipes", response_model=RecipeListResponse)
def get_recipes(
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(10, ge=1, le=100, description="Items per page"),
    sort: Optional[str] = Query(None, description="Field to sort by"),
    order: str = Query("asc", regex="^(asc|desc)$", description="Sort order"),
    db: Session = Depends(get_db)
):
    skip = (page - 1) * limit
    recipes, total = crud.get_recipes(
        db=db,
        skip=skip,
        limit=limit,
        sort_field=sort,
        sort_order=order
    )
    total_pages = math.ceil(total / limit) if total > 0 else 0
    return RecipeListResponse(
        total=total,
        page=page,
        limit=limit,
        pages=total_pages,
        recipes=recipes
    )

@app.get("/api/recipes/search", response_model=RecipeListResponse)
def search_recipes(
    title: Optional[str] = Query(None, description="Search by title"),
    cuisine: Optional[str] = Query(None, description="Filter by cuisine"),
    calories: Optional[str] = Query(None, description="Filter by calories"),
    total_time: Optional[str] = Query(None, description="Filter by total time"),
    rating: Optional[str] = Query(None, description="Filter by rating"),
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(10, ge=1, le=100, description="Items per page"),
    db: Session = Depends(get_db)
):
    skip = (page - 1) * limit
    calories_filter = parse_filter(calories) if calories else None
    total_time_filter = parse_filter(total_time) if total_time else None
    rating_filter = parse_filter(rating) if rating else None
    recipes, total = crud.search_recipes(
        db=db,
        title=title,
        cuisine=cuisine,
        calories_filter=calories_filter,
        total_time_filter=total_time_filter,
        rating_filter=rating_filter,
        skip=skip,
        limit=limit
    )
    total_pages = math.ceil(total / limit) if total > 0 else 0
    return RecipeListResponse(
        total=total,
        page=page,
        limit=limit,
        pages=total_pages,
        recipes=recipes
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
