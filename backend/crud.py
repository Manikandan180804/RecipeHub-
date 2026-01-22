from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from models import Recipe
from typing import Optional, List
import math

def get_recipes(
    db: Session,
    skip: int = 0,
    limit: int = 10,
    sort_field: Optional[str] = None,
    sort_order: str = "asc"
):
    query = db.query(Recipe)
    if sort_field:
        sort_column = getattr(Recipe, sort_field, None)
        if sort_column is not None:
            if sort_order.lower() == "desc":
                query = query.order_by(sort_column.desc())
            else:
                query = query.order_by(sort_column.asc())
    
    total = query.count()
    recipes = query.offset(skip).limit(limit).all()
    
    return recipes, total

def search_recipes(
    db: Session,
    title: Optional[str] = None,
    cuisine: Optional[str] = None,
    calories_filter: Optional[tuple] = None,
    total_time_filter: Optional[tuple] = None,
    rating_filter: Optional[tuple] = None,
    skip: int = 0,
    limit: int = 10
):
    query = db.query(Recipe)
    if title:
        query = query.filter(Recipe.title.ilike(f"%{title}%"))
    if cuisine:
        query = query.filter(Recipe.cuisine == cuisine)
    if rating_filter:
        operator, value = rating_filter
        if operator == ">=":
            query = query.filter(Recipe.rating >= value)
        elif operator == "<=":
            query = query.filter(Recipe.rating <= value)
        elif operator == ">":
            query = query.filter(Recipe.rating > value)
        elif operator == "<":
            query = query.filter(Recipe.rating < value)
        elif operator == "=":
            query = query.filter(Recipe.rating == value)
    if total_time_filter:
        operator, value = total_time_filter
        if operator == "<=":
            query = query.filter(Recipe.total_time <= value)
        elif operator == ">=":
            query = query.filter(Recipe.total_time >= value)
        elif operator == "<":
            query = query.filter(Recipe.total_time < value)
        elif operator == ">":
            query = query.filter(Recipe.total_time > value)
    total = query.count()
    recipes = query.offset(skip).limit(limit).all()
    if calories_filter:
        operator, value = calories_filter
        filtered_recipes = []
        for recipe in recipes:
            if recipe.nutrients and 'calories' in recipe.nutrients:
                try:
                    cal_str = recipe.nutrients['calories']
                    cal_value = float(cal_str.split()[0])
                    
                    if operator == "<=" and cal_value <= value:
                        filtered_recipes.append(recipe)
                    elif operator == ">=" and cal_value >= value:
                        filtered_recipes.append(recipe)
                    elif operator == "<" and cal_value < value:
                        filtered_recipes.append(recipe)
                    elif operator == ">" and cal_value > value:
                        filtered_recipes.append(recipe)
                except:
                    pass
        recipes = filtered_recipes
        total = len(filtered_recipes)
    
    return recipes, total

def create_recipe(db: Session, recipe_data: dict):
    recipe = Recipe(**recipe_data)
    db.add(recipe)
    db.commit()
    db.refresh(recipe)
    return recipe
