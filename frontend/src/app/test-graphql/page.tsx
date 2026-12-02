
"use client";

import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

interface HealthData {
    health: string;
}

const GET_HEALTH = gql`
    query GetHealth {
        health
    }
`;

export default function TestGraphQL() {
    const { loading, error, data } = useQuery<HealthData>(GET_HEALTH);

    if (loading) {
        return <p>Connecting to backend...</p>;
    }

    if (error) {
        return (
            <div>
                <h2>GraphQL Connection Failed</h2>
                <p>{error.message}</p>
            </div>
        );
    }

    return (
        <div>
            <h1>GraphQL Connected Successfully!</h1>
            <p>Backend Response: {data?.health}</p>
        </div>
    );
}
