import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Hardcoded roles for demo
const users = [
  { id: 1, name: "Admin", email: "admin@example.com", role: "admin", password: "1234" },
  { id: 2, name: "Teacher", email: "teacher@example.com", role: "teacher", password: "1234" },
  { id: 3, name: "Student", email: "student@example.com", role: "student", password: "1234" },
  { id: 4, name: "Parent", email: "parent@example.com", role: "parent", password: "1234" },
];

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = users.find(
          u => u.email === credentials.email && u.password === credentials.password
        );
        if (user) return user;
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
