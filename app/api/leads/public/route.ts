import { NextResponse } from "next/server";

const CRM_FAMILY_WILL_LEAD_URL =
  process.env.CRM_FAMILY_WILL_LEAD_URL ||
  process.env.CRM_PUBLIC_LEAD_URL?.replace(
    /\/api\/(leads|privilege-club-leads)\/public\/?$/,
    "/api/family-will-leads/public",
  ) ||
  "https://crm.truelegacy.in/api/family-will-leads/public";

const CRM_FORM_KEY =
  process.env.CRM_FAMILY_WILL_FORM_KEY ||
  process.env.CRM_FORM_KEY ||
  "";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    if (CRM_FORM_KEY) {
      headers["x-form-key"] = CRM_FORM_KEY;
    }

    const response = await fetch(CRM_FAMILY_WILL_LEAD_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => ({}))) as {
      message?: string;
      id?: string;
      lead_code?: string;
    };

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("FamilyWill lead proxy error:", error);
    return NextResponse.json(
      { message: "Failed to submit lead" },
      { status: 500 },
    );
  }
}
