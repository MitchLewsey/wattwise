# Database Migrations vs Seed Files

## Django Migrations

### What are Django Migrations?

Django migrations are Django's way of propagating changes you make to your models (adding a field, deleting a model, etc.) into your database schema. They're designed to be mostly automatic, but you'll need to know when to make them and when to run them.

### Key Commands

#### `python manage.py makemigrations`
- **Purpose**: Creates migration files based on changes to your models
- **What it does**: 
  - Detects changes in your model definitions (models.py)
  - Generates Python files in the `migrations/` folder
  - Each migration file contains instructions for how to modify the database schema
- **When to use**: After making changes to your models (adding fields, changing field types, etc.)

#### `python manage.py migrate`
- **Purpose**: Applies the migration files to your actual database
- **What it does**:
  - Reads migration files and executes the SQL commands
  - Updates your database schema to match your models
  - Keeps track of which migrations have been applied
- **When to use**: After creating migrations with `makemigrations`

### Example Workflow

```bash
# 1. Make changes to your models in models.py
# 2. Create migration files
python manage.py makemigrations

# 3. Apply migrations to database
python manage.py migrate
```

## Seed Files

### What are Seed Files?

Seed files are SQL scripts that create database tables and populate them with initial or test data. They're typically used to:
- Set up the complete database schema from scratch
- Populate the database with initial data
- Reset the database to a known state
- Create test data for development

### Traditional SQL Seed Files

#### Complete Database Setup
```sql
-- seed.sql
-- Create tables
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    content TEXT NOT NULL,
    author_id INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial data
INSERT INTO users (username, email) VALUES
    ('john_doe', 'john@example.com'),
    ('jane_smith', 'jane@example.com');

INSERT INTO posts (content, author_id) VALUES
    ('Hello, world!', 1),
    ('My first post!', 2);
```

#### Data-Only Seed Files
```sql
-- data_seed.sql
-- Clear existing data
DELETE FROM posts;
DELETE FROM users;

-- Insert fresh data
INSERT INTO users (username, email) VALUES
    ('test_user', 'test@example.com'),
    ('demo_user', 'demo@example.com');

INSERT INTO posts (content, author_id) VALUES
    ('Test post 1', 1),
    ('Test post 2', 1),
    ('Demo post', 2);
```

### Running SQL Seed Files

```bash
# Run complete seed file (creates tables + data)
psql -d acebook_django -f seed.sql

# Run data-only seed file
psql -d acebook_django -f data_seed.sql

# Or from within psql
\i seed.sql
```

## Migrations vs Seeds: Key Differences

| Aspect | Migrations | Seed Files |
|--------|------------|------------|
| **Purpose** | Schema changes (structure) | Complete database setup + data |
| **When to use** | Model changes | Initial setup, testing, reset |
| **Frequency** | Every model change | Development/testing |
| **Version control** | Tracked in migrations/ | Can be tracked in repo |
| **Reversibility** | Can be rolled back | Manual cleanup needed |
| **Environment** | All environments | Development/testing |
| **Format** | Python files | SQL files |

## When to Use Each

### Use Migrations When:
- Adding/removing fields from models
- Changing field types or constraints
- Creating new models
- Modifying database structure
- Deploying to production

### Use Seed Files When:
- Setting up a new database from scratch
- Creating test data for development
- Resetting database to known state
- Populating lookup tables
- Demo data for presentations
- Complete database recreation

## Best Practices

### Migrations
- Always review generated migration files
- Test migrations on a copy of production data
- Keep migrations small and focused
- Never edit existing migration files (create new ones)

### Seed Files
- Make seeds idempotent (safe to run multiple times)
- Use environment variables for sensitive data
- Include cleanup commands (DELETE statements)
- Document what data is being created
- Consider using transactions for data consistency
- Test seed files on a copy of production data

## Example: Complete Workflow

### Using Migrations (Django Way)
```bash
# 1. Make model changes
# Edit models.py

# 2. Create and apply migrations
python manage.py makemigrations
python manage.py migrate

# 3. Seed with initial data (if needed)
python manage.py seed_data

# 4. Verify everything works
python manage.py runserver
```

### Using Seed Files (Traditional SQL Way)
```bash
# 1. Create or update seed.sql file
# Edit seed.sql with table creation and data

# 2. Run seed file to set up database
psql -d acebook_django -f seed.sql

# 3. Verify everything works
python manage.py runserver
```

## Reseeding a Database

### Complete Reset (Migrations)
```bash
# Drop and recreate database
dropdb acebook_django
createdb acebook_django

# Apply all migrations
python manage.py migrate

# Seed with fresh data
python manage.py seed_data
```

### Complete Reset (Seed Files)
```bash
# Drop and recreate database
dropdb acebook_django
createdb acebook_django

# Run complete seed file
psql -d acebook_django -f seed.sql
```

### Partial Reset (Migrations)
```bash
# Clear specific data
python manage.py shell
>>> from myapp.models import Post
>>> Post.objects.all().delete()

# Reseed specific data
python manage.py seed_data
```

### Partial Reset (Seed Files)
```bash
# Run data-only seed file
psql -d acebook_django -f data_seed.sql
```

## Summary

- **Migrations** handle database schema changes and are essential for production deployments
- **Seed files** handle complete database setup (tables + data) and are useful for development and testing
- Use both together for a complete database management strategy
- Migrations are version-controlled and reversible, while seeds are typically SQL scripts
- Seed files can be more straightforward for complete database recreation
- Always test migrations and seeds in a safe environment before applying to production 