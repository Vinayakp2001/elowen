from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import create_db_and_tables
from app.config import settings

# Import all models BEFORE create_all() so SQLModel.metadata knows about every
# table. Without these imports the metadata is empty and create_all() is a no-op.
import app.models.user        # noqa: F401
import app.models.order       # noqa: F401
import app.models.cart        # noqa: F401
import app.models.wishlist    # noqa: F401
import app.models.newsletter  # noqa: F401

from app.routers import health, cart, checkout, webhooks, orders, newsletter, wishlist, auth, admin


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


app = FastAPI(title="Elowen API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(auth.router)
app.include_router(cart.router)
app.include_router(checkout.router)
app.include_router(webhooks.router)
app.include_router(orders.router)
app.include_router(newsletter.router)
app.include_router(wishlist.router)
app.include_router(admin.router)
