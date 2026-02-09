"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdminIngestPage() {
    const [actorId, setActorId] = useState("");
    const [inputJson, setInputJson] = useState("{}");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleTestRun = async () => {
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch("/api/admin/ingest", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ actorId, input: inputJson }),
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            setResult({ error: "Failed to run ingestion" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto py-10 max-w-4xl space-y-8">
            <h1 className="text-3xl font-bold">Admin: Apify Ingestion Tester</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Run Actor & Inspect Output</CardTitle>
                    <CardDescription>
                        Enter the Actor ID and Input JSON to trigger a real run. inspect the output to finalize the schema mapping.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="actorId">Apify Actor ID</Label>
                        <Input
                            id="actorId"
                            placeholder="e.g. aaSpP7M39TUNh1Xto"
                            value={actorId}
                            onChange={(e) => setActorId(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="inputJson">Input JSON (from Actor Console)</Label>
                        <Textarea
                            id="inputJson"
                            className="font-mono min-h-[200px]"
                            placeholder='{ "tickers": ["AAPL"] }'
                            value={inputJson}
                            onChange={(e) => setInputJson(e.target.value)}
                        />
                    </div>

                    <Button onClick={handleTestRun} disabled={loading}>
                        {loading ? "Running Actor..." : "Run Test & Fetch Data"}
                    </Button>

                    {result && (
                        <div className="mt-8 space-y-2">
                            <Label>Result Output (Sample)</Label>
                            <div className="bg-slate-950 text-slate-50 p-4 rounded-md overflow-x-auto max-h-[500px]">
                                <pre className="text-xs font-mono">
                                    {JSON.stringify(result, null, 2)}
                                </pre>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="text-sm text-gray-500">
                <p>Known Actors:</p>
                <ul className="list-disc list-inside">
                    <li>Financials: <code>aaSpP7M39TUNh1Xto</code></li>
                    <li>News: <code>js1CuMwbLnhJEQeW9</code></li>
                </ul>
            </div>
        </div>
    );
}
