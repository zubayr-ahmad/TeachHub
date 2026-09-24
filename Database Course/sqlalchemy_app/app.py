import argparse
import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text


def main() -> None:
    load_dotenv()

    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise RuntimeError("DATABASE_URL is missing from .env")

    parser = argparse.ArgumentParser(description="List products by category")
    parser.add_argument("category", nargs="?", default="Accessories")
    arguments = parser.parse_args()

    engine = create_engine(database_url)

    with engine.connect() as connection:
        database_name = connection.execute(
            text("SELECT current_database()")
        ).scalar_one()

    print(f"Connected to {database_name}\n")

    query = text("""
        SELECT id, name, price, quantity
        FROM products
        WHERE category = :category
          AND active = TRUE
        ORDER BY price
    """)

    with engine.connect() as connection:
        rows = connection.execute(
            query,
            {"category": arguments.category},
        ).mappings().all()

    if not rows:
        print(f"No active products found in {arguments.category}.")
        return

    for row in rows:
        print(
            f"{row['id']:>3}  {row['name']:<24} "
            f"Rs. {row['price']:>10}  stock: {row['quantity']}"
        )


if __name__ == "__main__":
    main()
