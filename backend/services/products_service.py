from extensions import db
from repositories.product_repository import (
    ProductAlreadyExistsError,
    ProductRepository,
)


repository = ProductRepository()


class ProductNotFoundError(Exception):
    pass


def initialize_products_database():
    db.create_all()


def get_products_records():
    return [product.to_dict() for product in repository.list_all()]


def get_product_record(product_id):
    product = repository.get_by_id(product_id)
    return product.to_dict() if product is not None else None


def create_product_record(product):
    return repository.create(product).to_dict()


def update_product_record(product_id, product_data):
    product = repository.get_by_id(product_id)
    if product is None:
        raise ProductNotFoundError
    return repository.update(product, product_data).to_dict()


def delete_product_record(product_id):
    product = repository.get_by_id(product_id)
    if product is None:
        raise ProductNotFoundError
    repository.delete(product)
