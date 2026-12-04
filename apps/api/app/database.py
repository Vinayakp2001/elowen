import time
from sqlmodel import SQLModel, create_engine, Session
from sqlalchemy import text
from app.config import settings

engine = create_engine(settings.database_url, echo=settings.environment == "development")


def create_db_and_tables():
    # Retry loop — on a fresh VPS postgres may not be ready the instant the API
    # container starts, even after the healthcheck passes.
    for attempt in range(1, 6):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            print(f"[DB] Connected on attempt {attempt}. Running create_all...")
            SQLModel.metadata.create_all(engine)
            print(f"[DB] create_all complete. Tables: {list(SQLModel.metadata.tables.keys())}")
            return
        except Exception as e:
            print(f"[DB] Attempt {attempt}/5 failed: {e}")
            if attempt < 5:
                time.sleep(3)
    print("[WARNING] Could not connect to database after 5 attempts — DB-dependent endpoints will fail.")


def get_session():
    with Session(engine) as session:
        yield session
