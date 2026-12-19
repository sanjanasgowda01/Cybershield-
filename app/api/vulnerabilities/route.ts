type Vulnerability = { cve: { id: string; published?: string; descriptions?: { lang: string; value: string }[] } };
export const runtime = 'nodejs';

export async function GET() {
  try {
    const end = new Date();
    const start = new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000);
    const query = new URLSearchParams({ pubStartDate: start.toISOString(), pubEndDate: end.toISOString(), resultsPerPage: '5' });
    const response = await fetch(`https://services.nvd.nist.gov/rest/json/cves/2.0?${query}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) return Response.json({ error: 'The NVD service did not return vulnerability data.' }, { status: 502 });
    const data = await response.json() as { vulnerabilities?: Vulnerability[] };
    return Response.json({ vulnerabilities: Array.isArray(data.vulnerabilities) ? data.vulnerabilities : [] });
  } catch {
    return Response.json({ error: 'The NVD service could not be reached.' }, { status: 502 });
  }
}
