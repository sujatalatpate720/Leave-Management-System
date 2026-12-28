import {useMsal} from "@azure/msal-react";
import {
  InteractionRequiredAuthError,
  InteractionStatus
} from "@azure/msal-browser";
import logo from "../../assets/3.png"
import { loginRequest, apiRequest } from "../../config/authConfig";
import { useAuth } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import style from "./Login.module.css"
import { useState, useEffect } from "react";


function Login() {
  const { instance, accounts, inProgress } = useMsal();
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (
      inProgress !== InteractionStatus.None ||
      accounts.length === 0
    ) {
      return;
    }

    const authenticateUser = async () => {
      try {
        setLoading(true);
        setError("");

        // Step 1: Set active Microsoft account
        const account = accounts[0];
        instance.setActiveAccount(account);

        // Step 2: Obtain backend API access token
        let tokenResponse;

        try {
          tokenResponse = await instance.acquireTokenSilent({
            ...apiRequest,
            account
          });
        } catch (err) {
          if (err instanceof InteractionRequiredAuthError) {
            await instance.acquireTokenRedirect({
              ...apiRequest,
              account
            });
            return;
          }

          throw err;
        }

        const accessToken = tokenResponse.accessToken;
        console.log(accessToken)

        // Step 3: Call backend login API
        const response = await fetch(
          "http://localhost:5000/api/auth/login",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
           
          }
        );
        console.log(response)

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Authentication failed"
          );
        }

        // Step 4: Save user information
        loginUser(data.user);

        // Step 5: Navigate based on role
        if (data.user.roles?.includes("HR")) {
          navigate("/hr-dashboard", { replace: true });
        } else if (data.user.roles?.includes("Supervisor")) {
          navigate("/supervisor-dashboard", { replace: true });
        } else {
          navigate("/employee-dashboard", { replace: true });
        }

      } catch (err) {
        console.error("Authentication error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    authenticateUser();

  }, [instance, accounts, inProgress, loginUser, navigate]);

  const handleLogin = async () => {
    setError("");

    try {
      await instance.loginRedirect(loginRequest);
    } catch (err) {
      setError(err.message);
    }
  };

return (
  <div className={style.loginPage}>

    <div className={style.loginCard}>

      {/* Company Logo */}
      
      <img src={logo} className={style.companyLogo}/>
      {/* Application Title */}
      <h1 className={style.title}>
        Leave Management System
      </h1>

      {/* Description */}
      <p className={style.description}>
        Manage your leave applications, leave balances,
        holidays in one place.
        Sign in with your RLAI Microsoft account to continue.
      </p>

      {/* Microsoft Login Button */}
      <button
        onClick={handleLogin}
        className={style.login}
        disabled={loading || inProgress !== InteractionStatus.None}
      >
        <span className={style.microsoftIcon}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </span>

        {loading ? "Signing in..." : "Sign in with Microsoft"}
      </button>

      {/* Error Message */}
      {error && (
        <div className={style.error}>
          {error}
        </div>
      )}

      {/* Security Information */}
      <div className={style.security}>
        <span>🔒</span>
        <span>Secured by Microsoft Entra ID</span>
      </div>

    </div>

    {/* Footer */}
    <div className={style.footer}>
      © RLAI · rightleft.ai
    </div>

  </div>
);

}

export default Login;
