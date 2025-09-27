"""
Add index to Token.created_at column for efficient daily filtering
Run this migration to update existing database schema
"""
from app import app, db
from models import Token

def upgrade():
    """Add index to created_at column"""
    with app.app_context():
        # Create index on created_at column if it doesn't exist
        with db.engine.connect() as conn:
            # Check if index already exists
            result = conn.execute(
                "SELECT name FROM sqlite_master WHERE type='index' AND name='ix_tokens_created_at'"
            )
            if not result.fetchone():
                # Create the index
                conn.execute("CREATE INDEX ix_tokens_created_at ON tokens (created_at)")
                print("✓ Added index to tokens.created_at column")
            else:
                print("✓ Index already exists on tokens.created_at column")

if __name__ == "__main__":
    upgrade()
    print("Migration completed successfully!")