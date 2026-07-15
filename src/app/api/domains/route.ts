import { NextRequest, NextResponse } from "next/server";

const NAMECOM_API_URL = process.env.NAMECOM_PRODUCTION === "true" 
  ? "https://api.name.com" 
  : "https://api.dev.name.com";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query");

  if (!query) {
    return NextResponse.json({ error: "Query parameter is required" }, { status: 400 });
  }

  const baseName = query.split(".")[0];
  if (!baseName) {
    return NextResponse.json({ error: "Invalid domain query" }, { status: 400 });
  }

  // Generate a comprehensive list of domains to check based on the user's query
  const extensions = [
    ".com", ".net", ".org", ".co", ".io", 
    ".me", ".info", ".biz", ".us", ".uk", 
    ".ca", ".dev", ".app", ".ai", ".tech",
    ".shop", ".store", ".online", ".site", ".website",
    ".blog", ".design", ".pro", ".tv", ".cc"
  ];
  const domainsToCheck = extensions.map(ext => `${baseName}${ext}`);

  // Fetch from Name.com
  let namecomResults: any = {};
  let apiError: string | null = null;
  
  try {
    const ncUser = process.env.NAMECOM_USERNAME;
    const ncToken = process.env.NAMECOM_TOKEN;
    
    if (ncUser && ncToken && ncUser !== "your_namecom_username_here") {
      const authHeader = `Basic ${Buffer.from(`${ncUser}:${ncToken}`).toString('base64')}`;
      const response = await fetch(`${NAMECOM_API_URL}/v4/domains:checkAvailability`, {
        method: "POST",
        headers: {
          "Authorization": authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ domainNames: domainsToCheck })
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.results) {
          data.results.forEach((item: any) => {
            namecomResults[item.domainName] = {
              available: item.purchasable,
              price: item.purchasePrice ? parseFloat(item.purchasePrice) : null
            };
          });
        }
      } else {
        const errorText = await response.text();
        console.error("Name.com API Error:", errorText);
        apiError = `Name.com API Error: ${errorText}`;
      }
    }
  } catch (error: any) {
    console.error("Name.com fetch failed:", error);
    apiError = `Fetch failed: ${error.message}`;
  }

  // If there's a hard API error (like 403 Permission Denied due to 2FA), return it to the frontend
  if (apiError) {
    return NextResponse.json({ error: apiError }, { status: 403 });
  }

  const isMock = Object.keys(namecomResults).length === 0;
  
  const finalResults = domainsToCheck.map((domain) => {
    if (isMock) {
      // Mock logic if no keys provided
      return {
        domain,
        available: Math.random() > 0.3,
        price: 10.99 + (Math.random() * 2),
      };
    }

    const ncData = namecomResults[domain] || { available: false, price: null };

    return {
      domain,
      available: ncData.available,
      price: ncData.price,
    };
  });

  return NextResponse.json({ results: finalResults, isMock });
}
