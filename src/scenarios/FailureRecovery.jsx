import React, { useState } from 'react';
import ScenarioRunner from '../components/ScenarioRunner';

const FailureRecovery = () => {
    const stepsConfig = [
        {
            title: "Order Placement",
            description: "Placing a test order for a low-stock SKU.",
            action: "POST /shopify/orders",
            duration: 1200,
            successMessage: "Order #5003 created. SKU-LIMITED"
        },
        {
            title: "3PL Synchronization",
            description: "Attempting to sync order to fulfillment.",
            action: "Syncing with 3PL API...",
            duration: 2500,
            successMessage: "Error: 3PL reports INSUFFICIENT_STOCK"
        },
        {
            title: "System Alert",
            description: "Ops Dashboard receives critical alert.",
            action: "POST /alerts/low-stock-critical",
            duration: 1000,
            successMessage: "Alert Triggered: 'SKU-LIMITED below threshold'"
        },
        {
            title: "Order Correction",
            description: "Automated tagging for customer service.",
            action: "PUT /shopify/orders/#5003",
            duration: 1500,
            successMessage: "Order tagged: 'OOS-Hold'. Email Triggered."
        }
    ];

    return (
        <ScenarioRunner
            scenarioTitle="Scenario D: Failure Recovery"
            description="Tests system resilience when 3PL reports an unexpected Out of Stock event for a placed order."
            stepsConfig={stepsConfig}
        />
    );
};

export default FailureRecovery;
