import { Button } from "@repo/ui";
import { api } from "@repo/lib";

// Example of API consumption
async function getData() {
    // This is a dummy call just to prevent build error if endpoint doesn't exist
    // In real app: return api.get('/data').then(res => res.data);
    return { message: "Hello from Economic Panel" };
}

export default async function Home() {
    const data = await getData();

    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
                <h1 className="text-4xl font-bold">Economic Panel</h1>
                <p>Data: {data.message}</p>
                <Button variant="destructive">
                    Click me (Shared UI)
                </Button>
            </div>
        </main>
    );
}
