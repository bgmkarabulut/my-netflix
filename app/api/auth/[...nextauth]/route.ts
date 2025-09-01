import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      // Sadece login sonrası
      if (url === baseUrl || url.startsWith(baseUrl)) {
        return "/profiles"; // login sonrası profile sayfası
      }
      return url; // başka yönlendirmeleri bozma
    },

    async jwt({ token, profile }) {
      if (profile) {
        token.id = profile.sub; // NextAuth'un user objesinden gelen 'id'yi kullan
      }
      return token;
    },
    async session({ session, token }) {
      if (token?.name) {
        //bbura sayesinde giriş yapan kişiye özel sayfası geliyor çıkış yapsa da silinmiyor.. session id'nin boş  olmasını önlüyo
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export const { GET, POST } = handlers;
