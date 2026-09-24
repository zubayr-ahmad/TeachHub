# Basic SQLAlchemy Connection

This is the runnable example for lesson 17. It keeps the connection and query in one file so the complete flow is easy to follow. It uses SQLAlchemy Core, not the ORM.

## Setup

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Open `.env` and replace `your_password` with the PostgreSQL password.

The `products` table and lesson 13 sample data must already exist.

## Run it

List active Accessories products:

```powershell
python app.py
```

Supply another category:

```powershell
python app.py Office
```

The program first shows `Connected to shop`. Then it safely sends the category as a bound parameter and prints matching products.
