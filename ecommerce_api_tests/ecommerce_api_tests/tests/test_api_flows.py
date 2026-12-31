"""
API tests for the MERN Ecommerce backend, based on actual routes in main.js:

    app.post("/api/Login", Login)
    app.post("/api/Register", Register)
    app.use("/api/users", ruser)
    app.use("/api/Addproduct", rProduct)
    app.use("/api/products", rproductitemsSchema)
    app.use("/api/Category", rCategory)
    app.use("/api/Cart", Authenticate, rcart)      # requires auth token
    app.use("/api/Order", Authenticate, rOrder)    # requires auth token

User schema (models/user.js): userName, email, password

TODO: confirm your backend PORT — check main.js for `const PORT = ...`
or your .env file. Common defaults are 5000 or 8000.
"""
import requests
import pytest
import random
import string

BASE_URL = "http://localhost:5000/api"  # TODO: change PORT if different


def random_email():
    suffix = "".join(random.choices(string.ascii_lowercase, k=6))
    return f"test_{suffix}@example.com"


@pytest.fixture(scope="module")
def test_user():
    """Registers a fresh test user once and returns their credentials."""
    email = random_email()
    payload = {
        "userName": "SeleniumTestUser",
        "email": email,
        "password": "Test@1234"
    }
    response = requests.post(f"{BASE_URL}/Register", json=payload)
    assert response.status_code in (200, 201), f"Register failed: {response.text}"
    return payload


def test_register_new_user(test_user):
    """Confirms the fixture's registration actually succeeded."""
    assert test_user["email"] is not None


def test_register_duplicate_email_fails(test_user):
    """Registering the same email twice should fail (not silently succeed)."""
    response = requests.post(f"{BASE_URL}/Register", json=test_user)
    assert response.status_code >= 400


def test_login_success(test_user):
    """Logs in with the registered user's real credentials."""
    payload = {
        "email": test_user["email"],
        "password": test_user["password"]
    }
    response = requests.post(f"{BASE_URL}/Login", json=payload)
    assert response.status_code == 200
    data = response.json()
    # Confirmed from Login.jsx: `const token = response.data.token`
    assert "token" in data


def test_login_wrong_password_fails(test_user):
    payload = {
        "email": test_user["email"],
        "password": "WrongPassword999"
    }
    response = requests.post(f"{BASE_URL}/Login", json=payload)
    assert response.status_code >= 400


def test_get_products_list():
    """Checks GET /api/products returns a list."""
    response = requests.get(f"{BASE_URL}/products")
    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_get_categories_list():
    """Checks GET /api/Category returns data."""
    response = requests.get(f"{BASE_URL}/Category")
    assert response.status_code == 200


def test_cart_requires_authentication():
    """
    /api/Cart is protected by Authenticate middleware —
    calling it without a token should be rejected (401/403), not succeed.
    """
    response = requests.get(f"{BASE_URL}/Cart")
    assert response.status_code in (401, 403)


def test_order_requires_authentication():
    """Same check for /api/Order — should require auth."""
    response = requests.get(f"{BASE_URL}/Order")
    assert response.status_code in (401, 403)


def test_cart_accessible_with_valid_token(test_user):
    """
    Logs in to get a token, then confirms /api/Cart works WITH authentication.
    This validates the Authenticate middleware accepts a real, valid token.
    """
    login_response = requests.post(f"{BASE_URL}/Login", json={
        "email": test_user["email"],
        "password": test_user["password"]
    })
    data = login_response.json()
    token = data.get("token")  # confirmed key from Login.jsx

    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get(f"{BASE_URL}/Cart", headers=headers)
    assert response.status_code == 200
