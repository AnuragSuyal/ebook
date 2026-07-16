import { NextRequest } from "next/server";
import { POST as createOrderPost, GET, PUT, DELETE, PATCH } from "@/app/api/orders/create/route";

export async function POST(req: NextRequest) {
  return createOrderPost(req);
}

export { GET, PUT, DELETE, PATCH };
