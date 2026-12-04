"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import styles from "./login.module.css";
import { Link } from "../../../i18n/navigation";

export default function LoginPage() {
    const t = useTranslations("Login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Handle form submission
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsLoading(true);
        // Simulate a backend login process
        try {

            // backend login logic here
        } catch (error) {
            console.error(error);
            setError(t("loginError"));
        } finally {
            setIsLoading(false);
        }
    }

    // Render the login form
    return (
        <main className={styles.loginPage}>
            <h1>{t("title")}</h1>
            <p>{t("welcome")}</p>
            <form onSubmit={handleSubmit} className={styles.loginForm}>

                <label htmlFor="email">{t("email")}</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
                <label htmlFor="password">{t("password")}</label>
                <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}

                />
                <button type="button" onClick={() => setShowPassword((current) => !current)}>
                    {showPassword ? t("hidePassword") : t("showPassword")}
                </button>
                {error && <p>{error}</p>}
                <button type="submit" disabled={isLoading}>
                    {isLoading ? t("loading") : t("submit")}
                </button>
                <p className={styles.loginPrompt}>
                    {t("registerPrompt")}{" "}
                    <Link href="/register">{t("registerLink")}</Link>
                </p>
            </form>
        </main>
    );
}
