import { NextRequest } from "next/server";
import { createBooking, getBooking } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return Response.json({ error: "Missing booking id." }, { status: 400 });
  }
  const booking = await getBooking(id);
  if (!booking) {
    return Response.json({ error: "Booking not found." }, { status: 404 });
  }
  return Response.json({ booking });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      serviceIds?: string[];
      date?: string;
      time?: string;
      name?: string;
      email?: string;
      phone?: string;
      notes?: string;
    };

    const booking = await createBooking({
      serviceIds: body.serviceIds ?? [],
      date: body.date ?? "",
      time: body.time ?? "",
      name: body.name ?? "",
      email: body.email ?? "",
      phone: body.phone ?? "",
      notes: body.notes,
    });

    return Response.json({ booking }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to complete the reservation.";
    return Response.json({ error: message }, { status: 400 });
  }
}
