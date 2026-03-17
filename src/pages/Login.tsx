import { useNavigate } from "react-router-dom";
import expressIcon from "@/assets/express-icon.png";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex">
      {/* Left */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="w-full max-w-sm space-y-6">
          <div className="flex items-center gap-2 mb-8">
            <img src={expressIcon} alt="Express" className="w-6 h-6 object-contain" />
            <span className="font-semibold text-foreground">Express</span>
            <span className="text-muted-foreground text-sm">· AI-powered data pipelines</span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in to continue to Express</p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-sm font-medium text-foreground transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="space-y-3">
            <input placeholder="Email" className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary" />
            <input placeholder="Password" type="password" className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary" />
            <button
              onClick={() => navigate("/")}
              className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
            >
              Sign in
            </button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a>
          </p>
          <p className="text-xs text-center text-muted-foreground">
            Terms · Privacy
          </p>
        </div>
      </div>

      {/* Right - desktop only */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/20 via-card to-background items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          {/* Abstract data flow SVG */}
          <svg className="w-full h-full opacity-20" viewBox="0 0 400 400">
            <circle cx="100" cy="100" r="30" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" />
            <circle cx="300" cy="80" r="20" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" />
            <circle cx="200" cy="250" r="25" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" />
            <circle cx="350" cy="300" r="35" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" />
            <circle cx="80" cy="320" r="15" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" />
            <line x1="130" y1="100" x2="280" y2="80" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="300" y1="100" x2="225" y2="230" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="200" y1="275" x2="315" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="100" y1="130" x2="175" y2="235" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="80" y1="305" x2="175" y2="260" stroke="hsl(var(--primary))" strokeWidth="0.5" />
          </svg>
        </div>
        <p className="text-xl font-semibold text-foreground z-10 text-center max-w-xs">
          Build data pipelines in minutes with AI
        </p>
      </div>
    </div>
  );
};

export default Login;
