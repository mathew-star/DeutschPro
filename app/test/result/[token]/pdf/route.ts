import { getSessionResult } from "@/lib/public/test-service";
import { buildResultPdf, cleanPdfName, resultPdfFileName } from "@/lib/public/result-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /test/result/[token]/pdf?name=… downloads the result as a one-page PDF. */
export async function GET(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const view = await getSessionResult(token);
  if (!view) return new Response("Result not found", { status: 404 });

  const url = new URL(request.url);
  const name = cleanPdfName(url.searchParams.get("name"));
  const resultUrl = `${url.origin}/test/result/${token}`;
  const pdf = await buildResultPdf(view, { name, resultUrl });

  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${resultPdfFileName(view.result.cefrEstimate, name)}"`,
      // The name is personal: never cache this response in shared caches.
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
