from flask import Flask
from flask_cors import CORS

from config import Config
from extensions import db
from models.product import Product
from routers.products_routers import products_bp
from services.products_service import initialize_products_database


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    if test_config:
        app.config.update(test_config)
    if not app.config.get("SQLALCHEMY_DATABASE_URI"):
        raise RuntimeError(
            "DATABASE_URL is required. Set it in the project .env file "
            "or as an environment variable."
        )

    CORS(app, resources={r"/products*": {"origins": "*"}})
    db.init_app(app)
    with app.app_context():
        initialize_products_database()

    app.register_blueprint(products_bp)
    return app


if __name__ == "__main__":
    app = create_app()
    app.run(
        host=app.config["HOST"],
        port=app.config["PORT"],
        debug=app.config["DEBUG"],
    )
