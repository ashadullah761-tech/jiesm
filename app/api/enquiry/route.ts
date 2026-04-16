import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, interested_course, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and Email are required" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("enquiries")
      .insert([
        {
          name,
          email,
          phone,
          interested_course,
          message,
        },
      ])
      .select();

    if (error) {
      console.error("Supabase insertion error:", error);
      return NextResponse.json(
        { error: `Supabase Error: ${error.message} (Code: ${error.code})` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Enquiry submitted successfully", data },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Unexpected server error:", err);
    return NextResponse.json(
      { error: `Internal Server Error: ${err.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}
