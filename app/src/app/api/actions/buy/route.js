const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept-Encoding",
};

export async function GET(request) {
  const payload = {
    type: "action",
    icon: "https://placehold.co/600x600/9945FF/FFFFFF/png?text=BlinkVault",
    title: "Solana Cheat Sheet",
    description: "Buy this PDF instantly with USDC. Delivery is automatic.",
    label: "Buy for 5 USDC",
  };

  return new Response(JSON.stringify(payload), { headers: HEADERS });
}

export async function OPTIONS() {
  return new Response(null, { headers: HEADERS });
}
