# MERN E-Commerce — API Test Suite

Backend API tests (using `requests` + `pytest`) built directly from your actual `main.js` routes and `user.js` schema.

## What's real vs what still needs confirming

**Confirmed from your code (already correct):**
- Routes: `/api/Register`, `/api/Login`, `/api/products`, `/api/Category`, `/api/Cart`, `/api/Order`
- User fields: `userName`, `email`, `password`
- `/api/Cart` and `/api/Order` require authentication (per `Authenticate` middleware in main.js)

**Still needs your input — marked `# TODO` in the code:**
1. **Backend PORT** — check your `main.js` for `const PORT = ...` or your `.env` file, then update `BASE_URL` in `test_api_flows.py` (currently guessing `5000`)
2. **Login response shape** — I don't know what your `Login` controller actually returns (e.g. `{ token: "..." }` vs `{ accessToken: "..." }` vs nested under `data`). Check your `Controllers/authentication.js` (or wherever `Login` is defined) and fix the key name in `test_login_success` and `test_cart_accessible_with_valid_token`.

## Setup

```bash
pip install -r requirements.txt
```

Make sure your backend server is running (`node server.js` or however you start it) and MongoDB is connected.

## Run

```bash
pytest tests/ -v
```

## Test cases

| Test | What it checks |
|---|---|
| `test_register_new_user` | Registration succeeds with valid data |
| `test_register_duplicate_email_fails` | Can't register the same email twice |
| `test_login_success` | Valid credentials return a token |
| `test_login_wrong_password_fails` | Wrong password is rejected |
| `test_get_products_list` | Product listing endpoint returns data |
| `test_get_categories_list` | Category endpoint returns data |
| `test_cart_requires_authentication` | Cart endpoint rejects unauthenticated requests |
| `test_order_requires_authentication` | Order endpoint rejects unauthenticated requests |
| `test_cart_accessible_with_valid_token` | Cart endpoint works correctly WITH a valid token |

## Next step: add UI (Selenium) tests too
This suite tests your **backend API** directly. For full end-to-end UI automation (clicking through the actual React pages), share:
- Your frontend port (usually `localhost:3000`)
- The actual `id`/`class` names on your login/register/product pages (inspect via browser DevTools)

...and I'll build the Selenium UI layer on top of this, pointed at your real app.
