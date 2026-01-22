from sqlalchemy import Column, Integer, String, Float, Text, JSON
from database import Base

class Recipe(Base):
    __tablename__ = "recipes"

    id = Column(Integer, primary_key=True, index=True)
    contient = Column(String, index=True)
    country_state = Column(String, index=True)
    cuisine = Column(String, index=True)
    title = Column(String, index=True)
    url = Column(String)
    rating = Column(Float, index=True)
    total_time = Column(Integer, index=True)
    prep_time = Column(Integer)
    cook_time = Column(Integer)
    description = Column(Text)
    ingredients = Column(JSON)
    instructions = Column(JSON)
    nutrients = Column(JSON)
    serves = Column(String)
