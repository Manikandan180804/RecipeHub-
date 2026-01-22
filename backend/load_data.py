import json
import sys
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import Recipe

def load_recipes_from_json(json_file_path: str):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        existing_count = db.query(Recipe).count()
        if existing_count > 0:
            response = input(f"Database already contains {existing_count} recipes. Do you want to clear and reload? (yes/no): ")
            if response.lower() != 'yes':
                print("Skipping data load.")
                return
            else:
                print("Clearing existing data...")
                db.query(Recipe).delete()
                db.commit()
        print(f"Loading data from {json_file_path}...")
        with open(json_file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print(f"Found {len(data)} recipes in JSON file.")
        count = 0
        for recipe_id, recipe_data in data.items():
            recipe = Recipe(
                contient=recipe_data.get('Contient'),
                country_state=recipe_data.get('Country_State'),
                cuisine=recipe_data.get('cuisine', ''),
                title=recipe_data.get('title', ''),
                url=recipe_data.get('URL'),
                rating=recipe_data.get('rating'),
                total_time=recipe_data.get('total_time'),
                prep_time=recipe_data.get('prep_time'),
                cook_time=recipe_data.get('cook_time'),
                description=recipe_data.get('description'),
                ingredients=recipe_data.get('ingredients', []),
                instructions=recipe_data.get('instructions', []),
                nutrients=recipe_data.get('nutrients', {}),
                serves=recipe_data.get('serves')
            )
            db.add(recipe)
            count += 1
            if count % 100 == 0:
                db.commit()
                print(f"Loaded {count} recipes...")
        db.commit()
        print(f"\n✓ Successfully loaded {count} recipes into the database!")
        total_recipes = db.query(Recipe).count()
        avg_rating = db.query(Recipe).filter(Recipe.rating != None).with_entities(
            Recipe.rating
        ).all()
        if avg_rating:
            avg = sum([r[0] for r in avg_rating]) / len(avg_rating)
            print(f"Total recipes in database: {total_recipes}")
            print(f"Average rating: {avg:.2f}")
        
    except FileNotFoundError:
        print(f"Error: File '{json_file_path}' not found.")
        sys.exit(1)
    except json.JSONDecodeError:
        print(f"Error: '{json_file_path}' is not a valid JSON file.")
        sys.exit(1)
    except Exception as e:
        print(f"Error loading data: {str(e)}")
        db.rollback()
        sys.exit(1)
    finally:
        db.close()

if __name__ == "__main__":
    json_file = "../US_recipes_null.json"
    if len(sys.argv) > 1:
        json_file = sys.argv[1]
    load_recipes_from_json(json_file)
