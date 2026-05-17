import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
    ],
    callbacks: {
        // callback 1: chạy khi user đăng nhập gg thành công
        async signIn({ user, account }) {
            try {
                console.log("Đã nhận data từ Google, đang gửi xuống be");

                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/google`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        socialId: account?.providerAccountId,
                        email: user.email,
                        displayName: user.name,
                        profilePicture: user.image,
                        role: 'User'
                    }),
                });

                const data = await response.json();
                // be trả về thành công (có token)
                if (response.ok) {
                    console.log("Be trả về Token thành công!");

                    // lưu token và thông tin của user từ be vào biến user của NextAuth
                    (user as any).backendToken = data.token;
                    (user as any).backendUser = data.user;

                    return true;
                }

                console.log("Be từ chối: ", data);
                return false;
            } catch (error) {
                console.error("Lỗi kết nối Be: ", error);
                return false;
            }
        },

        // callback 2: chuyển dữ liệu biến 'user' vào JWT Cookie của trình duyệt
        async jwt({ token, user }) {
            if (user) {
                token.backendToken = (user as any).backendToken;
                token.backendUser = (user as any).backendUser;
            }
            return token;
        },

        // callback 3: chuyển dữ liệu từ cookie -> session để Fe sử dụng (vẽ gd)
        async session({ session, token }) {
            (session as any).backendToken = token.backendToken;
            (session as any).backendUser = token.backendUser;
            return session;
        },
    },
    session: {
        strategy: "jwt",
    },
};