import type { Metadata } from "next";
import Link from "next/link";
import styles from "./blog.module.scss";
import { useMemo } from "react";

export const metadata: Metadata = {
    title: "Games",
};

function BlogPost({
    title,
    date: timestamp,
    children,
    slug,
}: {
    title: string;
    date: number;
    children: string;
    slug: string;
}) {
    const date = new Date(timestamp);
    const locale = useMemo(() => {
        if (navigator.languages !== undefined) return navigator.languages[0];
        return navigator.language;
    }, []);

    return (
        <Link href={"/blog/" + slug} className={styles.postItem}>
            <p>{title}</p>
            <p>
                Posted{" "}
                {date.toLocaleDateString(locale, {
                    dateStyle: "long",
                })}
            </p>
            <p>{children}</p>
        </Link>
    );
}

export default function BlogHome() {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
            }}
        >
            <span className="nocopy" />

            <Link href="/more/ats" className={styles.postItem}>
                <p>ATS Mods</p>
                <p>Download legacy ATS mod collections</p>
            </Link>
        </div>
    );
}
