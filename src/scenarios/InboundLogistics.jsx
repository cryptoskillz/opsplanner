import React, { useState } from 'react';
import ScenarioRunner from '../components/ScenarioRunner';

const InboundLogistics = () => {
    const stepsConfig = [
        {
            title: "Purchase Order Creation",
            description: "Generating PO in Unleashed Sandbox environment.",
            action: "POST /unleashed/purchase-orders",
            duration: 1500,
            successMessage: "PO-29481 Created Successfully"
        },
        {
            title: "3PL Reception",
            description: "3PL Simulator detecting new inbound PO.",
            action: "Listening for Webhook event: po_created",
            duration: 2000,
            successMessage: "Received payload for PO-29481. Processing..."
        },
        {
            title: "Stock Adjustment",
            description: "Simulating physical receipt of goods at warehouse.",
            action: "PUT /unleashed/stock-adjustments",
            duration: 1800,
            successMessage: "Stock level for SKU-ABC incremented by +50"
        },
        {
            title: "Validation Check",
            description: "Verifying data consistency across platforms.",
            action: "GET /unleashed/products/SKU-ABC",
            duration: 1000,
            successMessage: "Status: Validated. Stock on hand matches expected value."
        }
    ];

    return (
        <ScenarioRunner
            scenarioTitle="Scenario A: Inbound Logistics"
            description="End-to-end test of the Purchase Order to 3PL Receipt flow. Validates that stock levels update correctly in Unleashed when 3PL receives goods."
            stepsConfig={stepsConfig}
        />
    );
};

export default InboundLogistics;
