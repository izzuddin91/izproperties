import clientPromise from "@/lib/mongodb";

export async function GET() {
  const client = await clientPromise;
  const db = client.db("izproperties");
  const comments = await db.collection("comments").find({}).toArray();

  return Response.json(comments);
}

export async function POST(req) {
  const body = await req.json();
  const client = await clientPromise;
  const db = client.db("izproperties");
  const result = await db.collection("comments").insertOne({
    text: body.text,
    createdAt: new Date(),
  });

  return Response.json({ insertedId: result.insertedId });
}
