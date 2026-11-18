import { getTranslations } from "next-intl/server";
import type { AppLocale } from "../../../i18n/routing";
import style from "./about.module.css";

export default async function About({ locale }: { locale: AppLocale }) {
    const t = await getTranslations({ locale, namespace: "About" });
    return (
        <section id="about" className={style.about}>
            <div className={style.about__content}>
                <h2 className={style.about__title}>{t("title")}</h2>
                <p className={style.about__description}>{t("description")}</p>
                <p className={style.about__description}>{t("teamDescription")}</p>
            </div>
        </section>
    );
}