import { NextRequest } from "next/server";
import { POST as verifyPaymentPost, GET, PUT, DELETE, PATCH } from "@/app/api/orders/verify/route";

export async function POST(req: NextRequest) {
  return verifyPaymentPost(req);
}

export { GET, PUT, DELETE, PATCH };
