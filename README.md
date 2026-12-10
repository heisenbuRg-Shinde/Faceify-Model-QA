# Faceify Model QA

### Model Compression & Quality Assessment Platform

**Compress machine learning models. Measure performance. Evaluate quality. Make informed deployment decisions.**

Faceify Model QA is a model compression and quality assessment platform designed to help developers understand the trade-offs between model size, inference speed, memory consumption, and prediction quality.

The platform currently supports ONNX-based image classification models and provides an end-to-end workflow to upload models, apply INT8 quantization, run inference comparisons, and benchmark original versus compressed models.

---

## Overview

Deploying machine learning models often involves balancing multiple competing requirements:

- Smaller models require less storage and bandwidth.
- Faster inference improves application responsiveness.
- Lower memory consumption makes deployment easier on resource-constrained systems.
- Maintaining prediction quality is essential for reliable AI applications.

Faceify Model QA brings these measurements together in one platform, allowing users to evaluate how compression affects their models before deployment.

## Key Features

### 1. Model Registry & Upload

- Upload ONNX models through the web interface.
- Store uploaded model artifacts locally.
- Maintain model metadata in a persistent registry.
- View registered models and their details.
- Track original and compressed model variants.

### 2. INT8 Model Quantization

Faceify currently implements INT8 quantization using ONNX Runtime.

Two quantization strategies are supported:

| Technique | Implementation |
|---|---|
| Static Quantization | QDQ format using `quantize_static()` |
| Dynamic Quantization | Automatic fallback using `quantize_dynamic()` |

**Primary approach: Static INT8 QDQ Quantization**

- Quantization format: `QuantFormat.QDQ`
- Activation type: `QUInt8`
- Weight type: `QInt8`
- Calibration method: `MinMax`
- Per-channel quantization: Enabled

**Fallback approach: Dynamic INT8 Quantization**

If static quantization fails for certain older ONNX models or unsupported model configurations, Faceify automatically attempts dynamic INT8 quantization.

The generated compressed model is validated by loading it through an ONNX Runtime inference session.

### 3. Side-by-Side Model Comparison

Compare original and compressed models using the same input image.

The comparison workspace provides:

| Metric | Description |
|---|---|
| Top-1 Agreement | Whether both models predict the same top class |
| Confidence Delta | Difference in prediction confidence |
| Inference Latency | Execution time of each model |
| Speedup | Relative inference speed improvement |
| Model Size Reduction | Percentage reduction in model size |
| Top-k Predictions | Side-by-side prediction results |

This makes it easier to understand how quantization affects prediction behavior and inference performance.

### 4. Live KPI Benchmarking

Run CPU-based inference benchmarks on original and compressed ONNX models.

The benchmarking module currently performs 10 timed inference passes for each model.

**Available performance metrics:**

- Mean Inference Latency (ms)
- P95 Inference Latency (ms)
- Inference Speedup
- Throughput (images/sec)
- Model Size (MB)
- Model Size Reduction (%)
- Output Cosine Similarity (%)
- Top-1 Prediction Agreement (%)
- Peak Traced Memory (MB)

These measurements provide a broader picture of compression performance beyond model size alone.

### 5. System Information

The settings workspace displays runtime and environment information, including:

- FastAPI backend status
- Execution device
- PyTorch availability
- ONNX Runtime availability
- Supported task information

---

## Application Preview

The platform currently includes five primary workspaces:

| Workspace | Route | Status |
|---|---|---|
| Dashboard | `/` | Prototype data |
| Models | `/models` | Backend integrated |
| Compare | `/compare` | Backend integrated |
| KPIs | `/kpis` | Backend integrated |
| Settings | `/settings` | Backend integrated |

The interface follows a light editorial-clinical design language, featuring frosted-glass cards, a slate-to-blue background gradient, sticky navigation, and a responsive workspace layout.

---

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Python
- FastAPI
- Pydantic

### Machine Learning & Model Optimization
- ONNX
- ONNX Runtime
- ONNX Runtime Quantization
- PyTorch (runtime availability detection)

### Storage
- Local filesystem-based model storage
- JSON-based model metadata registry

---

## System Architecture

Faceify follows a frontend-backend architecture.

```text
                  FACEIFY MODEL QA
                         |
             +-----------+-----------+
             |                       |
          FRONTEND                BACKEND
             |                       |
          Next.js                 FastAPI
             |                       |
     +-------+-------+       +-------+--------+
     |       |       |       |       |        |
 Dashboard Models Compare  Upload Compression Benchmark
             |       |       |       |        |
             +-------+-------+-------+--------+
                             |
                      ONNX Runtime
                             |
                  +----------+----------+
                  |                     |
             Original Model       INT8 Model
                  |                     |
                  +----------+----------+
                             |
                     Evaluation Metrics
                             |
                  Comparison & KPI Views
```

### Model Processing Workflow

```text
       Upload ONNX Model
               |
               v
        Model Registry
               |
               v
       INT8 Quantization
               |
        +------+------+
        |             |
     Static         Dynamic
      QDQ           Fallback
        |             |
        +------+------+
               |
               v
       Compressed Model
               |
        +------+------+
        |             |
     Inference     Benchmark
        |             |
        +------+------+
               |
               v
       Quality & Performance
           Evaluation
```

---

## Getting Started

Follow these instructions to run Faceify locally.

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- Python 3.10+
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/heisenbuRg-Shinde/Faceify-Model-QA.git
```

```bash
cd Faceify-Model-QA
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Activate it on macOS/Linux:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

### 3. Set Up the Frontend

Open another terminal at the project root:

```bash
npm install
```

Start the Next.js development server:

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000
```

**Note:** Configure the frontend's backend API base URL according to the project's existing environment configuration. Refer to the backend `.env.example` for the backend's environment settings.

---

## API Reference

The backend currently exposes the following primary API endpoints:

| Method | Endpoint | Function |
|---|---|---|
| POST | `/api/v1/models/upload` | Upload an ONNX model |
| GET | `/api/v1/models` | Retrieve registered models |
| POST | `/api/v1/models/{model_id}/compress` | Compress a model using INT8 quantization |
| POST | `/api/v1/models/{model_id}/predict` | Run model inference |
| POST | `/api/v1/models/benchmark` | Benchmark original and compressed models |
| GET | `/api/v1/system/info` | Retrieve system information |

---

## Project Structure

```text
Faceify-Model-QA/
│
├── app/
│   ├── compare/
│   ├── kpis/
│   ├── models/
│   ├── settings/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   ├── core/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── data/
│   │   └── models.json
│   │
│   ├── tests/
│   └── requirements.txt
│
├── components/
│   ├── charts/
│   ├── live-kpis-workspace.tsx
│   ├── model-compare-workspace.tsx
│   ├── app-sidebar.tsx
│   └── ...
│
├── lib/
│
├── public/
│
├── storage/
│   ├── models/
│   └── compressed/
│
└── package.json
```

---

## Current Scope & Limitations

Faceify is actively under development. The current implementation has the following scope:

| Capability | Current Support |
|---|---|
| ONNX Model Upload | Implemented |
| Model Registry | Implemented |
| INT8 Static Quantization | Implemented |
| INT8 Dynamic Quantization | Implemented as fallback |
| Original vs Compressed Inference | Implemented |
| CPU Benchmarking | Implemented |
| Quality Comparison Metrics | Implemented |
| System Information | Implemented |
| Model Pruning | Not implemented |
| Knowledge Distillation | Not implemented |
| FP16 Conversion | Not implemented |
| GPU Benchmarking | Not implemented |
| Dashboard Live Data | Not yet integrated |

**Important considerations:**

- Current compression support is focused on ONNX INT8 quantization.
- The current supported task is image classification.
- Benchmarking is currently CPU-based.
- Pre-seeded registry entries may contain metadata without corresponding model artifacts. Uploaded models should be used for actual inference and benchmarking.
- The dashboard currently contains prototype data; the Models, Compare, KPIs, and Settings workspaces are connected to the backend.

---

## Future Scope

Potential areas of further development include:

- Support for additional model architectures and tasks.
- Additional compression techniques such as pruning and FP16 conversion.
- Knowledge distillation workflows.
- GPU-based benchmarking.
- More comprehensive accuracy and quality evaluation.
- Extended benchmarking configurations and reproducibility.
- Integration of real-time backend metrics into the dashboard.
- Improved model compatibility and validation.

These are potential extensions, not currently implemented features.

---

## Why Faceify?

Model compression should not be evaluated using model size alone.

A compressed model might be smaller and faster, but those improvements are only useful when its prediction quality remains acceptable for the intended application.

Faceify aims to make these trade-offs measurable through a unified workflow for model optimization, inference comparison, and performance assessment.

---

## Contributing

Contributions, suggestions, and ideas are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement and test your changes.
4. Submit a pull request describing your contribution.

Please ensure that new compression techniques are validated for both model compatibility and prediction quality.

---

## License

No license has been specified for this repository yet.

---

**Faceify Model QA**

*Making model optimization measurable.*