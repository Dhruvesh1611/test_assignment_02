
import clientPromise from "@/app/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("test");
  const companies = db.collection("companies");

  const location = params.location;
  const result = await companies
    .find({ location: { $regex: location, $options: "i" } })
    .toArray();

  return NextResponse.json({ items: result });
}