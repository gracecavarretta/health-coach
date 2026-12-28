import { Webhook } from "npm:standardwebhooks@1.0.0";

type HookRequest = {
  user?: {
    user_metadata?: {
      signup_invite_code_hash?: unknown;
    };
  };
};

function jsonResponse(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function sha256Hex(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

Deno.serve(async (request: Request) => {
  if (request.method !== "POST") {
    return jsonResponse({
      error: { message: "Method not allowed.", http_code: 405 },
    }, 405);
  }

  const hookSecret = Deno.env.get("BEFORE_USER_CREATED_HOOK_SECRET");
  const signupCode = Deno.env.get("SIGNUP_CODE");
  if (!hookSecret || !hookSecret.startsWith("v1,whsec_") || !signupCode || signupCode.length < 16) {
    console.error("Before-user-created hook is missing required configuration.");
    return jsonResponse({
      error: { message: "Signup verification is not configured.", http_code: 503 },
    }, 503);
  }

  const payload = await request.text();
  let event: HookRequest;
  try {
    const webhook = new Webhook(hookSecret.replace(/^v1,whsec_/, ""));
    event = webhook.verify(payload, Object.fromEntries(request.headers)) as HookRequest;
  } catch {
    return jsonResponse({
      error: { message: "Invalid signup verification request.", http_code: 401 },
    }, 401);
  }

  const suppliedHash = event.user?.user_metadata?.signup_invite_code_hash;
  const expectedHash = await sha256Hex(signupCode);
  if (
    typeof suppliedHash !== "string" ||
    !/^[a-f0-9]{64}$/i.test(suppliedHash) ||
    suppliedHash.toLowerCase() !== expectedHash
  ) {
    return jsonResponse({
      error: { message: "A valid invite code is required to create an account.", http_code: 403 },
    }, 403);
  }

  return jsonResponse({}, 200);
});
