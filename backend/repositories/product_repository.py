from sqlalchemy.exc import IntegrityError

from extensions import db
from models.product import Product


class ProductAlreadyExistsError(Exception):
    pass


class ProductRepository:
    def list_all(self):
        return Product.query.order_by(Product.id).all()

    def get_by_id(self, product_id):
        return db.session.get(Product, product_id)

    def create(self, product_data):
        product = Product(**product_data)
        db.session.add(product)
        try:
            db.session.commit()
        except IntegrityError as error:
            db.session.rollback()
            raise ProductAlreadyExistsError from error
        db.session.refresh(product)
        return product

    def update(self, product, product_data):
        for field, value in product_data.items():
            setattr(product, field, value)
        try:
            db.session.commit()
        except IntegrityError as error:
            db.session.rollback()
            raise ProductAlreadyExistsError from error
        db.session.refresh(product)
        return product

    def delete(self, product):
        db.session.delete(product)
        db.session.commit()
