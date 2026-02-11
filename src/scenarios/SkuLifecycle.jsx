import React, { useState } from 'react';
import ScenarioRunner from '../components/ScenarioRunner';

const SkuLifecycle = () => {
    const stepsConfig = [
        {
            title: "New SKU Submission",
            description: "Submitting new product data via Internal Form.",
            action: "POST /internal-forms/sku-request",
            duration: 1200,
            successMessage: "SKU-992 (Lavender Refill) - PENDING APPROVAL"
        },
        {
            title: "Manager Approval",
            description: "Simulating operational sign-off.",
            action: "PUT /sku-request/SKU-992/approve",
            duration: 1000,
            successMessage: "Request marked APPROVED"
        },
        {
            title: "Unleashed Creation",
            description: "Creating base product and BOM in Unleashed.",
            action: "POST /unleashed/products",
            duration: 2000,
            successMessage: "Product Created: SKU-992. Linked Bill of Materials."
        },
        {
            title: "Asset Enrichment",
            description: "Fetching imagery from Pics.io Mock.",
            action: "GET /pics-io/assets?tag=SKU-992",
            duration: 1500,
            successMessage: "Found 3 assets. URLs retrieved."
        },
        {
            title: "Sync Tool Execution",
            description: "Internal Sync Tool pushing enriched SKU to Shopify Sandbox.",
            action: "SyncTool.push(SKU-992)",
            duration: 2500,
            successMessage: "SYNC LOG: Created Variant ID 88392. Images Attached."
        }
    ];

    return (
        <ScenarioRunner
            scenarioTitle="Scenario C: SKU Lifecycle"
            description="Validates the creation of a new product from internal request through to live listing on Shopify."
            stepsConfig={stepsConfig}
        />
    );
};

export default SkuLifecycle;
