from flask import Blueprint, jsonify, request
from pydantic import ValidationError

from repositories.product_repository import ProductAlreadyExistsError
from schemas.product_schema import ProductCreate, ProductUpdate
from services.products_service import (
    ProductNotFoundError,
    create_product_record,
    delete_product_record,
    get_product_record,
    get_products_records,
    update_product_record,
)


products_bp = Blueprint("products", __name__)


@products_bp.route("/products", methods=["GET"])
def get_products():
    products = get_products_records()
    return jsonify(products)


@products_bp.route("/products/<string:product_id>", methods=["GET"])
def get_product(product_id):
    product = get_product_record(product_id)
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
        created_product = create_product_record(product.model_dump())
    except ProductAlreadyExistsError:
        return jsonify({"error": "A product with this id already exists"}), 409

    return jsonify(created_product), 201


@products_bp.route("/products/<string:product_id>", methods=["PUT", "PATCH"])
def update_product(product_id):
    if not request.is_json:
        return jsonify({"error": "Content-Type must be application/json"}), 415

    payload = request.get_json()
    try:
        product = ProductUpdate.model_validate(payload)
    except ValidationError as error:
        details = error.errors(include_context=False, include_url=False)
        return jsonify({"error": "Invalid product", "details": details}), 400

    updates = product.model_dump(exclude_unset=True)
    if not updates:
        return jsonify({"error": "No fields provided"}), 400

    try:
        updated_product = update_product_record(product_id, updates)
    except ProductNotFoundError:
        return jsonify({"error": "Product not found"}), 404

    return jsonify(updated_product)


@products_bp.route("/products/<string:product_id>", methods=["DELETE"])
def delete_product(product_id):
    try:
        delete_product_record(product_id)
    except ProductNotFoundError:
        return jsonify({"error": "Product not found"}), 404
    return "", 204




