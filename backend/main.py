import os
from pathlib import Path

from flask import Flask

from routers.products_routers import products_bp
from services.products_service import initialize_products_database


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_mapping(
        DATABASE_PATH=os.environ.get(
            "CATALOG_DATABASE_PATH",
            str(Path(__file__).resolve().parent / "instance" / "catalogo.db"),
        )
    )
    if test_config:
        app.config.update(test_config)

    initialize_products_database(app.config["DATABASE_PATH"])
    app.register_blueprint(products_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=True)
