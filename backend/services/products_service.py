import sqlite3
from pathlib import Path


class ProductAlreadyExistsError(Exception):
    pass


def _connect(database_path):
    connection = sqlite3.connect(database_path)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_products_database(database_path):
    Path(database_path).parent.mkdir(parents=True, exist_ok=True)
    with _connect(database_path) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                price REAL NOT NULL CHECK (price > 0),
                image TEXT NOT NULL
            )
            """
        )


def get_products_records(database_path):
    with _connect(database_path) as connection:
        rows = connection.execute(
            "SELECT id, price, image FROM products ORDER BY id"
        ).fetchall()
    return [dict(row) for row in rows]


def get_product_record(database_path, product_id):
    with _connect(database_path) as connection:
        row = connection.execute(
            "SELECT id, price, image FROM products WHERE id = ?",
            (product_id,),
        ).fetchone()
    return dict(row) if row is not None else None


def create_product_record(database_path, product):
    try:
        with _connect(database_path) as connection:
            connection.execute(
                "INSERT INTO products (id, price, image) VALUES (?, ?, ?)",
                (product["id"], product["price"], product["image"]),
            )
    except sqlite3.IntegrityError as error:
        if "UNIQUE constraint failed" in str(error):
            raise ProductAlreadyExistsError from error
        raise
    return product
