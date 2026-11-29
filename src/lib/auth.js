import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { MongoClient, ObjectId } from "mongodb";
import nodemailer from "nodemailer";

// reuse one connection in dev (Next.js reloads files often)
const globalForMongo = globalThis;
const client = globalForMongo._waggaMongo || new MongoClient(process.env.MONGODB_URI);
if (!globalForMongo._waggaMongo) globalForMongo._waggaMongo = client;
const db = client.db(process.env.DB_NAME || "wagga");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }, // Gmail App Password
});

export const auth = betterAuth({
  database: mongodbAdapter(db),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    requireEmailVerification: true, // fake emails never become active
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await transporter.sendMail({
        from: `"Wagga" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: "Verify your email for Wagga",
        html: `<p>Hi ${user.name},</p><p>Welcome to Wagga. Click the button to verify your email.</p>
               <p><a href="${url}" style="background:#1F5F46;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Verify email</a></p>
               <p>If you did not sign up, ignore this email.</p>`,
      });
    },
  },

  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
    github: { clientId: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET },
  },

  // Same email on Google and GitHub = one account
  account: { accountLinking: { enabled: true, trustedProviders: ["google", "github"] } },

  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "traveller", input: false }, // nobody can set this from sign up
      isBlocked: { type: "boolean", defaultValue: false, input: false },
      phone: { type: "string", required: false },
    },
  },

  hooks: {
    // password rule: 6+ characters, one uppercase, one lowercase
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const p = ctx.body?.password || "";
        if (p.length < 6 || !/[A-Z]/.test(p) || !/[a-z]/.test(p)) {
          throw new APIError("BAD_REQUEST", { message: "Password needs 6+ characters, one uppercase and one lowercase letter." });
        }
      }
    }),
  },

  databaseHooks: {
    session: {
      create: {
        // blocked users cannot start a session
        before: async (session) => {
          const u = await db.collection("user").findOne({ _id: new ObjectId(session.userId) });
          if (u?.isBlocked) return false;
        },
      },
    },
  },

  onAPIError: { errorURL: "/signin" },
});
