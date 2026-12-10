# Facefiy ML Engine (Backend)

The **Facefiy ML Engine** is a high-performance, model-agnostic Python backend service built for the **Facefiy Model QA Platform**. It handles AI model execution, hardware profiling, computer vision quality metrics, and model compression workflows (INT8 static quantization, FP16, and structured pruning).

This service runs independently from the Next.js frontend application.

---

## 1. Architecture & Design Principles

- **Framework**: FastAPI with asynchronous lifespan management.
- **Model Interoperability**: ONNX Runtime (CPU execution target) and PyTorch.
- **Initial Task**: Image classification (ResNet-50 reference architecture).
- **Separation of Concerns**: Route handlers are lightweight HTTP proxies; domain and system logic resides in `app/services/` and `app/core/`.
- **Stateless & Scalable**: Health checks and system diagnostics inspect dependencies and runtime configuration without loading heavy model checkpoints.

---

## 2. Directory Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                     # Application factory, CORS, and lifecycle setup
│   ├── api/
│   │   ├── __init__.py             # API router aggregation (/api/v1)
│   │   └── routes/
│   │       ├── __init__.py
│   │       └── health.py           # /health and /system/info endpoints
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py               # Pydantic Settings loaded from .env
│   │   └── logging.py              # Centralized structured logger
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── health.py               # Response Pydantic models
│   └── services/
│       ├── __init__.py
│       └── system_service.py       # Diagnostic and environment inspection logic
├── tests/
│   ├── __init__.py
│   └── test_health.py              # Automated test suite using pytest & httpx
├── .env.example                    # Template environment variables
├── .gitignore                      # Python-specific git ignore rules
├── requirements.txt                # Production and development dependencies
└── README.md                       # Backend technical documentation
```

---

## 3. Setup and Installation (Windows PowerShell)

### Step 1: Open PowerShell and Navigate to `backend`
```powershell
cd "c:\Users\Shlok Shinde\Documents\EngineeringTY\Sem 5\EDI\CP\Facefiy-Model-QA\backend"
```

### Step 2: Create a Python Virtual Environment
```powershell
python -m venv .venv
```

### Step 3: Activate the Virtual Environment
```powershell
.\.venv\Scripts\Activate.ps1
```

> **Note**: If script execution is restricted on Windows, enable local script execution with:
> `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process`

### Step 4: Install Dependencies
```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Step 5: Configure Environment Variables
```powershell
Copy-Item .env.example .env
```

---

## 4. Running the Backend Server

Start the development server with live reload:

```powershell
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

The interactive documentation will be available at:
- **Swagger UI**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **ReDoc**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

## 5. Running Automated Tests

Run the test suite with `pytest`:

```powershell
pytest -v
```

All tests execute against mock HTTP clients and do not require downloading model weights or image datasets.

---

## 6. Available API Endpoints

| Method | Endpoint | Description | Sample Output |
|---|---|---|---|
| `GET` | `/health` | Root health check | `{"status": "healthy", "service": "facefiy-ml-engine", "version": "1.0.0"}` |
| `GET` | `/api/v1/health` | Versioned health check | `{"status": "healthy", "service": "facefiy-ml-engine", "version": "1.0.0"}` |
| `GET` | `/api/v1/system/info` | Execution device, task & dependency status | `{"service": "facefiy-ml-engine", "version": "1.0.0", "device": "cpu", "supported_task": "image_classification", ...}` |

---

## 7. Implementation Status (Milestone 1)

### Implemented:
- Modular FastAPI application initialization with CORS and lifespan logging.
- Structured centralized logging (`timestamp | level | module | message`).
- Pydantic Settings configuration reading from `.env`.
- `/health` and `/api/v1/system/info` endpoints.
- Lightweight system capability service (`SystemService`).
- Automated tests verifying status codes, payload structures, device configuration, and app initialization.

### Postponed to Later Milestones:
- ResNet-50 reference architecture weights ingestion.
- ONNX model conversion and ONNX Runtime execution pipeline.
- INT8 static post-training quantization and calibration.
- Real dataset loader and batch image preprocessing.
- Computer vision quality evaluators (accuracy, precision, recall, F1, confusion matrix).
- Background asynchronous job queues and database persistence.
