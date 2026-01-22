# Database Schema Documentation

## Overview

The application uses SQLite as the database engine with JSON support for storing complex nutritional data. The database contains a single `recipes` table with all recipe information.

## Table: recipes

### Schema Definition

| Column | Type | Nullable | Indexed | Description |
|--------|------|----------|---------|-------------|
| id | INTEGER | No | Primary Key | Auto-incrementing unique identifier |
| contient | VARCHAR | Yes | Yes | Continent (e.g., "North America") |
| country_state | VARCHAR | Yes | Yes | Country or state (e.g., "US") |
| cuisine | VARCHAR | No | Yes | Cuisine type (e.g., "Southern Recipes") |
| title | VARCHAR | No | Yes | Recipe title |
| url | VARCHAR | Yes | No | Source URL |
| rating | FLOAT | Yes | Yes | User rating (0-5 scale) |
| total_time | INTEGER | Yes | Yes | Total time in minutes |
| prep_time | INTEGER | Yes | No | Preparation time in minutes |
| cook_time | INTEGER | Yes | No | Cooking time in minutes |
| description | TEXT | Yes | No | Recipe description |
| ingredients | JSON | Yes | No | List of ingredients |
| instructions | JSON | Yes | No | List of instruction steps |
| nutrients | JSON | Yes | No | Nutritional information dictionary |
| serves | VARCHAR | Yes | No | Serving size (e.g., "8 servings") |

### SQL Schema Creation

```sql
CREATE TABLE recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    contient VARCHAR,
    country_state VARCHAR,
    cuisine VARCHAR NOT NULL,
    title VARCHAR NOT NULL,
    url VARCHAR,
    rating FLOAT,
    total_time INTEGER,
    prep_time INTEGER,
    cook_time INTEGER,
    description TEXT,
    ingredients JSON,
    instructions JSON,
    nutrients JSON,
    serves VARCHAR
);

-- Create indexes for frequently queried fields
CREATE INDEX idx_cuisine ON recipes(cuisine);
CREATE INDEX idx_title ON recipes(title);
CREATE INDEX idx_rating ON recipes(rating);
CREATE INDEX idx_total_time ON recipes(total_time);
CREATE INDEX idx_contient ON recipes(contient);
CREATE INDEX idx_country_state ON recipes(country_state);
```

## Field Details

### JSON Fields

#### nutrients
Stores nutritional information as a JSON object:
```json
{
  "calories": "389 kcal",
  "carbohydrateContent": "48 g",
  "cholesterolContent": "78 mg",
  "fiberContent": "3 g",
  "proteinContent": "5 g",
  "saturatedFatContent": "10 g",
  "sodiumContent": "254 mg",
  "sugarContent": "28 g",
  "fatContent": "21 g",
  "unsaturatedFatContent": "0 g"
}
```

#### ingredients
Array of ingredient strings:
```json
[
  "1 (1 pound) sweet potato, with skin",
  "0.5 cup butter, softened",
  "1 cup white sugar",
  ...
]
```

#### instructions
Array of instruction step strings:
```json
[
  "Place whole sweet potato in pot and cover with water; bring to a boil.",
  "Preheat the oven to 350 degrees F (175 degrees C).",
  ...
]
```

## Sample Queries

### Get all recipes with high ratings
```sql
SELECT id, title, cuisine, rating, total_time
FROM recipes
WHERE rating >= 4.5
ORDER BY rating DESC
LIMIT 10;
```

### Find quick recipes (under 30 minutes)
```sql
SELECT id, title, total_time, rating
FROM recipes
WHERE total_time <= 30
ORDER BY rating DESC;
```

### Search recipes by title
```sql
SELECT id, title, cuisine, rating
FROM recipes
WHERE title LIKE '%potato%'
ORDER BY rating DESC;
```

### Get recipes by cuisine
```sql
SELECT id, title, rating, total_time
FROM recipes
WHERE cuisine = 'Southern Recipes'
ORDER BY rating DESC
LIMIT 20;
```

### Count recipes by cuisine
```sql
SELECT cuisine, COUNT(*) as recipe_count
FROM recipes
GROUP BY cuisine
ORDER BY recipe_count DESC;
```

### Get average rating statistics
```sql
SELECT 
    COUNT(*) as total_recipes,
    AVG(rating) as avg_rating,
    MIN(rating) as min_rating,
    MAX(rating) as max_rating
FROM recipes
WHERE rating IS NOT NULL;
```

## Data Loading

The database is populated from `US_recipes_null.json` using the `load_data.py` script:

```bash
cd backend
python load_data.py
```

### Data Mapping

JSON field → Database field:
- `Contient` → `contient`
- `Country_State` → `country_state`
- `cuisine` → `cuisine`
- `title` → `title`
- `URL` → `url`
- `rating` → `rating`
- `total_time` → `total_time`
- `prep_time` → `prep_time`
- `cook_time` → `cook_time`
- `description` → `description`
- `ingredients` → `ingredients` (stored as JSON)
- `instructions` → `instructions` (stored as JSON)
- `nutrients` → `nutrients` (stored as JSON)
- `serves` → `serves`

## Database Statistics

After loading `US_recipes_null.json`:
- **Total recipes**: ~1,582 recipes
- **Cuisines**: Various (Southern Recipes, Okra Recipes, etc.)
- **Average rating**: ~4.6
- **Time range**: 5 minutes to 200+ minutes

## Performance Considerations

### Indexes
Indexes are created on frequently queried fields:
- `cuisine` - For cuisine-based filtering
- `title` - For title searches
- `rating` - For rating-based sorting/filtering
- `total_time` - For time-based filtering

### JSON Queries
- SQLite's JSON1 extension is enabled by default in modern versions
- For production with PostgreSQL, use JSONB type for better performance
- Calorie filtering is done in Python to avoid complex JSON queries in SQLite

## Backup and Restore

### Backup
```bash
# Create backup
sqlite3 recipes.db ".backup recipes_backup.db"

# Or use dump
sqlite3 recipes.db .dump > recipes_backup.sql
```

### Restore
```bash
# From backup file
cp recipes_backup.db recipes.db

# From SQL dump
sqlite3 recipes.db < recipes_backup.sql
```

## Schema Migrations

To modify the schema:
1. Create a backup of the database
2. Use SQLAlchemy's migration tools or write migration scripts
3. Test thoroughly before applying to production

Example migration for adding a new field:
```sql
ALTER TABLE recipes ADD COLUMN author VARCHAR;
```
