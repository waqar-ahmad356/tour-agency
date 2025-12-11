import Booking from "@/app/models/Booking";
import Tour from "@/app/models/Tour";
import dbConnect from "@/lib/mongoose";
import { NextResponse } from "next/server";

interface BookingBody {
  tourId: string;
  userId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  guests: number;
  bookingDate: string;
  specialRequests?: string;
  totalPrice: number;
  status: string;
}
export async function POST(req: Request) {
  try {
    await dbConnect();

    const body: BookingBody = await req.json();
    console.log('Received booking data:', body);

    const { tourId, firstName, lastName, email, phone, bookingDate, guests, totalPrice } = body;

    // Validate required fields
    const missingFields = [];
    if (!tourId) missingFields.push('tourId');
    if (!firstName) missingFields.push('firstName');
    if (!lastName) missingFields.push('lastName');
    if (!email) missingFields.push('email');
    if (!phone) missingFields.push('phone');
    if (!bookingDate) missingFields.push('bookingDate');
    if (!guests) missingFields.push('guests');
    if (!totalPrice) missingFields.push('totalPrice');
    
    if (missingFields.length > 0) {
      console.log('Missing fields:', missingFields);
      return NextResponse.json({ message: `Missing required fields: ${missingFields.join(', ')}` }, { status: 400 });
    }

    // Fetch tour details
    const tour = await (Tour as any).findById(tourId);
    if (!tour) {
      return NextResponse.json({ message: "Tour not found" }, { status: 404 });
    }

    const booking = await (Booking as any).create({ 
      ...body, 
      userName: `${firstName} ${lastName}`,
      userEmail: email,
      userPhone: phone,
      tour: tourId,
      tourTitle: tour.title,
      tourImage: tour.image,
      status: body.status || "confirmed"
    });

    return NextResponse.json({ message: "Booking created", booking }, { status: 201 });
  } catch (error: any) {
    console.error("Booking API Error:", error); // <-- check server logs
    return NextResponse.json({ message: "Internal Server Error", error: error.message }, { status: 500 });
  }
}


export async function GET(req: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const userEmail = searchParams.get("userEmail");
    const userId = searchParams.get("userId");

    let query = {};
    if (userEmail) {
      query = { userEmail };
    } else if (userId) {
      query = { userId };
    } else {
      return NextResponse.json({ message: "userEmail or userId query is required" }, { status: 400 });
    }

    const bookings = await (Booking as any).find(query).sort({ createdAt: -1 });

    return NextResponse.json(bookings, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error fetching bookings", error: error.message },
      { status: 500 }
    );
  }
}


