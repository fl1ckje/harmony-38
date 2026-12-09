export async function sendToWorker(payload: Record<string, unknown>) {
    const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined
    if (!endpoint) throw new Error('VITE_LEAD_ENDPOINT не задан')
    const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error(String(res.status))
}