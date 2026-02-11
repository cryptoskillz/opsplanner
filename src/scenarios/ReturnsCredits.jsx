import React, { useState } from 'react';
import ScenarioRunner from '../components/ScenarioRunner';

const ReturnsCredits = () => {
    const stepsConfig = [
        {
            title: "Simulate Return",
            description: "Evri mock generates a 'Return to Sender' payload.",
            action: "POST /evri/webhook/tracking",
            duration: 1500,
            successMessage: "Tracking #EV-999: STATUS_RTS (Undeliverable)"
        },
        {
            title: "Returns Analysis",
            description: "System processes return reason.",
            action: "Analysing Reason Code: 04 (Address Not Found)",
            duration: 1000,
            successMessage: "Category: Requires Ops Review"
        },
        {
            title: "Inventory Quarantine",
            description: "Moving stock back into Unleashed (Quarantine Location).",
            action: "POST /unleashed/stock-transfer",
            duration: 2000,
            successMessage: "1x SKU-ABC moved to LQ-QUARANTINE"
        },
        {
            title: "Credit Note Logic",
            description: "Drafting credit note for customer service.",
            action: "POST /shopify/draft_orders",
            duration: 1000,
            successMessage: "Draft Credit Note Created for Review"
        }
    ];

    return (
        <ScenarioRunner
            scenarioTitle="Scenario E: Returns & Credits"
            description="Validates the automated handling of failed deliveries, ensuring stock is quarantined rather than lost."
            stepsConfig={stepsConfig}
        />
    );
};

export default ReturnsCredits;
