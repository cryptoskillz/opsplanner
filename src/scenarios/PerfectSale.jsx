import React, { useState } from 'react';
import ScenarioRunner from '../components/ScenarioRunner';

const PerfectSale = () => {
    const stepsConfig = [
        {
            title: "Simulate Order",
            description: "Injecting test order into Shopify Sandbox (Plus + Skio).",
            action: "POST /shopify/orders",
            duration: 1500,
            successMessage: "Order #5002 - Status: ACCEPTED"
        },
        {
            title: "Fulfillment Logic (Custom App)",
            description: "Custom Fulfillment App identifies order & applies logic tags.",
            action: "FulfillmentApp.process(order)",
            duration: 1200,
            successMessage: "APP LOG: Tags applied: 'ready-to-fulfill', 'uk-warehouse'"
        },
        {
            title: "3PL Poll & Dispatch",
            description: "3PL Mock retrieves tagged order.",
            action: "GET /shopify/orders?status=open&tag=ready",
            duration: 2500,
            successMessage: "3PL Worker: Order pulled for dispatch"
        },
        {
            title: "Evri Label Generation",
            description: "Requesting shipping label from Evri Mock.",
            action: "POST /evri/generate-label",
            duration: 2000,
            successMessage: "Label EV-993-228 generated. Tracking URL returned."
        },
        {
            title: "3PL Fulfillment Execution",
            description: "3PL Mock confirms pack & dispatch, updating Shopify status.",
            action: "PUT /shopify/orders/#5002/fulfillments",
            duration: 2000,
            successMessage: "Shopify Order Status: FULFILLED. Tracking #EV-993-228 attached."
        },
        {
            title: "Stock Depletion",
            description: "Updating Unleashed BOM based on order items.",
            action: "Syncing Stock Levels",
            duration: 1800,
            successMessage: "Reduced: 1x Bottle, 1x Packaging Box from BOM"
        },
        {
            title: "Financial Recording",
            description: "Verifying Invoice in Xero Sandbox.",
            action: "GET /xero/invoices?reference=#5002",
            duration: 1500,
            successMessage: "Invoice created. VAT verified at 20%."
        }
    ];

    return (
        <ScenarioRunner
            scenarioTitle="Scenario B: The Perfect Sale"
            description="Simulates a complete B2C order flow from Shopify through fulfillment to financial reconciliation in Xero."
            stepsConfig={stepsConfig}
        />
    );
};

export default PerfectSale;
