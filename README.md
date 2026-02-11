# Mirror Ops: Integrated Operational Test Suite (Prototype)

This is a comprehensive, interactive prototype for the "Mirror Ops" test suite described in the feasibility study.
It visualizes the operational workflows across Shopify, Unleashed, Xero, and 3PL integrations.

## Features
- **Interactive Scenarios**: Run simulations for all 5 key workflows (A-E).
- **Real-time Status Feedback**: Visual cues for running, completed, and failed steps.
- **Premium Dashboard**: Dark mode interface designed for operational monitoring.
- **Mock Logic**: Simulated API latency and responses.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal).

## Scenarios Included
- **A. Inbound Logistics**: PO Creation -> 3PL Receipt -> Stock Update.
- **B. Perfect Sale**: Shopify Order -> Fulfillment -> Invoice.
- **C. SKU Lifecycle**: Form Submission -> Approval -> Sync.
- **D. Failure Recovery**: Handling Out-of-Stock events from 3PL.
- **E. Returns & Credits**: Processing return-to-sender loops.

built with Vite + React + Lucide Icons.
