import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../auth/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const from = (useLocation().state?.from?.pathname) || "/";

  return (
    <main className="center">
      <div className="section" style={{ width: 420 }}>
        <h1>Sign in to EZTechMovie</h1>
        <GoogleLogin
          ux_mode="popup"
          onSuccess={(cred) => {
            const profile = jwtDecode(cred.credential);
            setUser({
              name: profile.name,
              email: profile.email,
              picture: profile.picture,
              sub: profile.sub,
            });
            navigate(from, { replace: true });
          }}
          onError={() => alert("Login failed")}
        />
      </div>
    </main>
  );
}
