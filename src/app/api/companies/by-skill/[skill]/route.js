

// app/api/companies/by-skill/[skill]/route.js
import clientPromise from "@/app/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("test");
  const companies = db.collection("companies");

  const skill = params.skill;
  const result = await companies
    .find({ "hiringCriteria.skills": { $regex: skill, $options: "i" } })
    .toArray();

  return NextResponse.json({ items: result });
}