from flask import Flask, Request 
from routers.products_routers import products_bp

# create a Flask application instance
app = Flask(__name__)



if __name__ == "__main__":
    app.run(debug=True)


app.blueprints.register(products_bp)