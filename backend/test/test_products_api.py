import tempfile
import unittest
from pathlib import Path

from extensions import db
from main import create_app


class ProductsApiTests(unittest.TestCase):
    def setUp(self):
        self.temporary_directory = tempfile.TemporaryDirectory()
        database_path = Path(self.temporary_directory.name) / "products.db"
        self.app = create_app(
            {
                "TESTING": True,
                "SQLALCHEMY_DATABASE_URI": f"sqlite:///{database_path}",
            }
        )
        self.client = self.app.test_client()

    def tearDown(self):
        with self.app.app_context():
            db.session.remove()
            db.engine.dispose()
        self.temporary_directory.cleanup()

    def test_create_and_retrieve_product(self):
        product = {
            "id": "wireless-headphones",
            "price": 89.9,
            "image": "https://example.com/headphones.jpg",
        }

        created = self.client.post("/products", json=product)
        self.assertEqual(created.status_code, 201)
        self.assertEqual(created.get_json(), product)

        listing = self.client.get("/products")
        self.assertEqual(listing.status_code, 200)
        self.assertEqual(listing.get_json(), [product])

        retrieved = self.client.get("/products/wireless-headphones")
        self.assertEqual(retrieved.status_code, 200)
        self.assertEqual(retrieved.get_json(), product)

    def test_missing_product_returns_not_found(self):
        response = self.client.get("/products/unknown")

        self.assertEqual(response.status_code, 404)
        self.assertEqual(response.get_json(), {"error": "Product not found"})

    def test_duplicate_product_id_returns_conflict(self):
        product = {
            "id": "ceramic-mug",
            "price": 18.5,
            "image": "https://example.com/mug.jpg",
        }
        self.client.post("/products", json=product)

        response = self.client.post("/products", json=product)

        self.assertEqual(response.status_code, 409)

    def test_invalid_product_returns_validation_error(self):
        response = self.client.post(
            "/products",
            json={"id": "", "price": 0, "image": ""},
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.get_json()["error"], "Invalid product")

    def test_update_and_delete_product(self):
        product = {
            "id": "desk-lamp",
            "price": 25,
            "image": "https://example.com/lamp.jpg",
        }
        self.client.post("/products", json=product)

        updated = self.client.patch(
            "/products/desk-lamp",
            json={"price": 30},
        )
        self.assertEqual(updated.status_code, 200)
        self.assertEqual(updated.get_json()["price"], 30)

        deleted = self.client.delete("/products/desk-lamp")
        self.assertEqual(deleted.status_code, 204)
        self.assertEqual(self.client.get("/products/desk-lamp").status_code, 404)


if __name__ == "__main__":
    unittest.main()
