# Apex Quantum AI • API Reference
Institutional-grade microservice endpoints

## Backend FastAPI Architecture

The FastAPI microserver handles websocket connections from MT5, cTrader and holds direct hooks to our LLM neural core.

### 1. Market Rate Stream
* **URL:** `/api/v1/rates/live`
* **Method:** `GET` (SSE/Websocket)
* **Response Stream:**
  ```json
  {
    "symbol": "XAUUSD",
    "bid": 2342.45,
    "ask": 2342.55,
    "unix_timestamp": 1782349021
  }
  ```

### 2. Multi-Agent Interrogator
* **URL:** `/api/v1/ai/interrogate`
* **Method:** `POST`
* **Request:**
  ```json
  {
    "agent_id": "smc",
    "prompt": "Find Fair Value Gaps on GBPUSD on 15M charts"
  }
  ```
* **Response:**
  ```json
  {
    "agent_id": "smc",
    "status": "HEALTHY",
    "findings": ["Bullish CHOCH identified near structure.", "FVG gap remains unresolved at 1.2540"]
  }
  ```

### 3. Order Placement Gateway
* **URL:** `/api/v1/execution/order`
* **Method:** `POST`
* **Request:**
  ```json
  {
    "broker_target": "MT5",
    "symbol": "XAUUSD",
    "order_type": "BUY",
    "volume": 2.50,
    "sl": 2335.00,
    "tp": 2360.00
  }
  ```
* **Response:**
  ```json
  {
    "order_id": "mt5-901237a",
    "status": "FILLED",
    "average_latency_ms": 14,
    "slippage_points": 0.05
  }
  ```
