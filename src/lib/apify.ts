import { ApifyClient } from "apify-client";

// Initialize the ApifyClient with API token
// Ensure APIFY_API_TOKEN is set in your environment variables
const client = new ApifyClient({
    token: process.env.APIFY_API_TOKEN,
});

export interface RunActorOptions {
    actorId: string;
    input: Record<string, any>;
    memoryMbytes?: number;
    timeoutSecs?: number;
}

export async function runActorAndFetchDataset(options: RunActorOptions) {
    const { actorId, input, memoryMbytes, timeoutSecs } = options;

    console.log(`Starting actor ${actorId} with input:`, JSON.stringify(input).slice(0, 100) + "...");

    // Filter out undefined options
    const runOptions = Object.fromEntries(
        Object.entries({ memoryMbytes, timeoutSecs: timeoutSecs || 300, waitSecs: timeoutSecs || 300 })
            .filter(([_, v]) => v !== undefined)
    );

    // Start the actor and wait for it to finish
    const run = await client.actor(actorId).call(input, runOptions);

    console.log(`Actor run finished with status: ${run.status}`);

    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Actor run failed with status ${run.status}`);
    }

    // Fetch results from the default dataset
    const { items } = await client.dataset(run.defaultDatasetId).listItems();

    return {
        run,
        items,
    };
}
