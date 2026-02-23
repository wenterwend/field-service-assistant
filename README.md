# 🔧 Field Service AI Assistant

An AI-powered incident reporting tool for field service technicians. Submit an equipment incident and get instant analysis from Claude — including severity classification, suggested actions, estimated resolution time, and a draft work order.

## Features

- Submit equipment incidents via a simple web form
- Real-time AI analysis powered by Claude (Anthropic)
- Structured output: severity, classification, suggested actions, draft work order
- Immediate attention warnings for critical incidents
- In-memory incident history (no database required)

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Zustand, Axios |
| Backend | Node.js 20, Express 5 |
| AI | Anthropic SDK (`claude-sonnet-4-6`) |
| Deployment | Docker Compose |

## Project Structure

```
field-service-assistant/
├── docker-compose.yml
├── .env                        # Root env (used by Docker Compose)
├── backend/
│   ├── Dockerfile
│   ├── .env                    # Local dev env
│   └── src/
│       ├── app.js
│       ├── routes/incidents.js
│       ├── controllers/incidentController.js
│       ├── services/
│       │   ├── incidentService.js
│       │   └── aiService.js
│       └── repositories/incidentRepository.js
└── frontend/
    ├── Dockerfile
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── IncidentForm.jsx
        │   └── AIAnalysisCard.jsx
        └── store/incidentStore.js
```

## Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- An [Anthropic API key](https://console.anthropic.com)

### Setup

1. Clone the repository and navigate to the project folder:
   ```bash
   cd field-service-assistant
   ```

2. Create a `.env` file in the root of `field-service-assistant/`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

3. Build and start both services:
   ```bash
   docker-compose up --build
   ```

4. Open your browser to `http://localhost:5173`

### Local Development (without Docker)

**Backend:**
```bash
cd backend
npm install
# ensure backend/.env has ANTHROPIC_API_KEY set
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## API

Base URL: `http://localhost:3001/api/v1`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/incidents` | Submit a new incident for AI analysis |
| `GET` | `/incidents` | List all incidents |
| `GET` | `/incidents/:id` | Get a single incident by ID |

### POST /incidents — Request Body

```json
{
  "equipmentId": "UNIT-447",
  "equipmentType": "UPS System",
  "location": "Data Center Floor 2",
  "description": "Unit is emitting a high-pitched beeping sound and the display shows a battery fault.",
  "reportedBy": "Jane Smith"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "equipmentId": "UNIT-447",
    "status": "analyzed",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "aiAnalysis": {
      "severity": "high",
      "classification": "Battery Fault",
      "suggestedActions": ["..."],
      "estimatedResolutionTime": "2-4 hours",
      "draftWorkOrder": "...",
      "requiresImmediateAttention": true
    }
  }
}
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key |
| `PORT` | No | Backend port (default: `3001`) |
| `NODE_ENV` | No | Environment (`development` / `production`) |

## Notes

- Incident data is stored **in memory** and resets when the backend restarts
- The frontend connects to the backend at `http://localhost:3001` (hardcoded for local dev)
