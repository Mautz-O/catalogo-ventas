from extensions import db


class Product(db.Model):
    __tablename__ = "products"

    id = db.Column(db.String(100), primary_key=True)
    price = db.Column(db.Float, nullable=False)
    image = db.Column(db.String(2048), nullable=False)

    __table_args__ = (
        db.CheckConstraint("price > 0", name="ck_products_price_positive"),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "price": float(self.price),
            "image": self.image,
        }
