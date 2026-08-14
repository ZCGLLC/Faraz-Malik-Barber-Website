import { NextRequest } from "next/server";
import { getAvailability, summarizeServices } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  const servicesParam = request.nextUrl.searchParams.get("services") ?? "";
  const serviceIds = servicesParam.split(",").filter(Boolean);

  if (!date) {
    return Response.json({ error: "Missing date." }, { status: 400 });
  }

  try {
    const { durationMin } = summarizeServices(serviceIds);
    const slots = await getAvailability(date, durationMin);
    return Response.json({ date, durationMin, slots });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load availability.";
    return Response.json({ error: message }, { status: 400 });
  }
}
