
"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import styles from "./register.module.css";
import { Link } from "../../../i18n/navigation";


export default function RegisterPage() {
    const t = useTranslations("Register");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [username, setUsername] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);


    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsLoading(true);


        if (!email || !password || !confirmPassword || !username) {
            setError(t("missingFields"));
            setIsLoading(false);
            return
        }



        if (password.length < 6) {
            setError(t("shortPassword"));
            setIsLoading(false);
            return
        }
        if (password !== confirmPassword) {
            setError(t("passwordMismatch"));
            setIsLoading(false);
            return
        }

        setIsLoading(false);
    }
    return (
        <main className={styles.registerPage}>
            <h1>{t("title")}</h1>
            <p>{t("welcome")}</p>
            <form onSubmit={handleSubmit} className={styles.registerForm}>
                <label htmlFor="username">{t("username")}</label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    required
                    autoComplete="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />

                <label htmlFor="email">{t("email")}</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <label htmlFor="password">{t("password")}</label>
                <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                <label htmlFor="confirmPassword">{t("confirmPassword")}</label>
                <input
                    type={showPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                />

                <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword((current) => !current)}
                >
                    {showPassword ? t("hidePassword") : t("showPassword")}
                </button>

                {error && <p className={styles.errorMessage}>{error}</p>}

                <button type="submit" className={styles.submitButton} disabled={isLoading}>
                    {isLoading ? t("loading") : t("submit")}
                </button>

                <p className={styles.loginPrompt}>
                    {t("loginPrompt")}{" "}
                    <Link href="/login">{t("loginLink")}</Link>
                </p>
            </form>
        </main>
    );
}
