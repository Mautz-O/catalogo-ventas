from flask import Blueprint, current_app, jsonify, request
from pydantic import ValidationError

from schemas.product_schema import ProductCreate
from services.products_service import (
    ProductAlreadyExistsError,
    create_product_record,
    get_product_record,
    get_products_records,
)


products_bp = Blueprint("products", __name__)


@products_bp.route("/products", methods=["GET"])
def get_products():
    products = get_products_records(current_app.config["DATABASE_PATH"])
    return jsonify(products)


@products_bp.route("/products/<string:product_id>", methods=["GET"])
def get_product(product_id):
    product = get_product_record(current_app.config["DATABASE_PATH"], product_id)
    if product is None:
        return jsonify({"error": "Product not found"}), 404
    return jsonify(product)


@products_bp.route("/products", methods=["POST"])
def create_product():
    if not request.is_json:
        return jsonify({"error": "Content-Type must be application/json"}), 415

    payload = request.get_json()
    try:
        product = ProductCreate.model_validate(payload)
    except ValidationError as error:
        details = error.errors(include_context=False, include_url=False)
        return jsonify({"error": "Invalid product", "details": details}), 400

    try:
        created_product = create_product_record(
            current_app.config["DATABASE_PATH"],
            product.model_dump(),
        )
    except ProductAlreadyExistsError:
        return jsonify({"error": "A product with this id already exists"}), 409

    return jsonify(created_product), 201




