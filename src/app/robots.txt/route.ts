import { NextResponse } from "next/server";

export async function GET() {
  const content = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /_next/static/media/*.map

# Explicit AI & Answer Engine Crawler Access (GEO / AEO)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: CCBot
Allow: /

# Sitemaps & AI Knowledge Discovery
Sitemap: https://www.geopetroleum.com/sitemap.xml
# LLMs-Txt: https://www.geopetroleum.com/llms.txt
# LLMs-Full-Txt: https://www.geopetroleum.com/llms-full.txt
# AI-Knowledge-API: https://www.geopetroleum.com/api/llm
# OpenAPI-Spec: https://www.geopetroleum.com/openapi.json
# API-Docs: https://www.geopetroleum.com/developers
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
