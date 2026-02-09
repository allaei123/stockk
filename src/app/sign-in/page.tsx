import { SignIn, SignedIn, SignedOut, SignOutButton } from "@clerk/nextjs";
import Link from "next/link";

export default function SignInPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-stretch gap-0 px-4 py-16 md:grid-cols-2">
                <div className="flex flex-col justify-center pr-0 md:pr-12">
                    <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        EquityLens
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black leading-tight">
                        Welcome back
                    </h1>
                    <p className="mt-4 text-muted-foreground">
                        Sign in to continue your research terminal with saved watchlists,
                        AI analysis, and live market views.
                    </p>

                    <div className="mt-8 text-xs text-muted-foreground">
                        New here?{" "}
                        <Link className="text-white hover:underline" href="/sign-up">Create an account</Link>
                    </div>
                </div>

                <div className="flex items-center justify-center pt-10 md:pt-0">
                    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl">
                        <SignedOut>
                            <SignIn
                                routing="hash"
                                signUpUrl="/sign-up"
                                afterSignInUrl="/dashboard"
                                appearance={{
                                    variables: {
                                        colorPrimary: "#6366f1",
                                        colorText: "#e5e7eb",
                                        colorTextSecondary: "#9ca3af",
                                        colorBackground: "rgba(0,0,0,0)",
                                        colorInputBackground: "rgba(255,255,255,0.04)",
                                        colorInputText: "#e5e7eb",
                                        borderRadius: "12px",
                                    },
                                    elements: {
                                        card: "shadow-none bg-transparent",
                                        headerTitle: "text-white",
                                        headerSubtitle: "text-muted-foreground",
                                        formButtonPrimary:
                                            "bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest",
                                        formFieldLabel: "text-xs font-bold uppercase tracking-widest text-muted-foreground",
                                        formFieldInput: "border-white/10",
                                        dividerLine: "bg-white/10",
                                        dividerText: "text-muted-foreground",
                                        socialButtonsBlockButton:
                                            "border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-white",
                                        footerActionLink: "text-white hover:underline",
                                    },
                                }}
                            />
                        </SignedOut>
                        <SignedIn>
                            <div className="space-y-4 text-sm text-muted-foreground">
                                <div className="text-white text-base font-semibold">You are already signed in.</div>
                                <div>
                                    Go to the dashboard or sign out to switch accounts.
                                </div>
                                <div className="flex items-center gap-3">
                                    <Link href="/dashboard" className="text-white hover:underline">Go to Dashboard</Link>
                                    <SignOutButton>
                                        <button className="text-muted-foreground hover:text-white underline">
                                            Sign out
                                        </button>
                                    </SignOutButton>
                                </div>
                            </div>
                        </SignedIn>
                    </div>
                </div>
            </div>
        </div>
    );
}
