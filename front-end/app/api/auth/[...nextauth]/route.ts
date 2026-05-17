import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// khởi tạo NextAuth
const handler = NextAuth(authOptions);

// nextjs yêu cầu phải export handler cho GET và POST
export { handler as GET, handler as POST }