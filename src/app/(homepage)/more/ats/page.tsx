import { ABox, ButtonBoxRow } from "@/components/box";
import { StaticButton } from "@/components/button";
import Theme from "@/components/theme";
import Link from "next/link";
import styles from "../blog.module.scss";

export default function MoreAts() {
    return (
        <Theme colour={"blue.fg"}>
            <span className="nocopy" />

            <Link className={styles.backLink} href={"/more"}>
                <svg
                    aria-hidden="true"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <path
                        fill="currentColor"
                        d="M12.7 3.3a1 1 0 0 0-1.4 0l-5 5a1 1 0 0 0 1.4 1.4L11 6.42V20a1 1 0 1 0 2 0V6.41l3.3 3.3a1 1 0 0 0 1.4-1.42l-5-5Z"
                        className=""
                    ></path>
                </svg>
                Back
            </Link>

            <article className={styles.article}>
                <h1>ATS Mods</h1>
                <p>Download legacy ATS mods and collections</p>

                <h2 style={{ fontSize: 14, fontWeight: 500, marginBottom: 6, color: "rgba(255, 255, 255, 0.6)" }}>
                    Required collection
                </h2>
                <ABox
                    noStack
                    rel="noreferrer"
                    target="_blank"
                    href="https://steamcommunity.com/sharedfiles/filedetails/?id=3577280676"
                >
                    <ButtonBoxRow>
                        <p>Steam Collection</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Subscribe
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>

                <h2 style={{ fontSize: 14, fontWeight: 500, marginBottom: 6, color: "rgba(255, 255, 255, 0.6)" }}>
                    Required downloads
                </h2>
                <ABox rel="noreferrer" target="_blank" href="https://cdn.realsgii2.dev/archive/ats/Edison_BDE.scs">
                    <ButtonBoxRow>
                        <p>Edison BDE</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Download
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>
                <ABox rel="noreferrer" target="_blank" href="https://cdn.realsgii2.dev/archive/ats/RSG_Megapack.scs">
                    <ButtonBoxRow>
                        <p>RealSGII2 Megapack</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Download
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>

                <h2 style={{ fontSize: 14, fontWeight: 500, marginBottom: 6, color: "rgba(255, 255, 255, 0.6)" }}>
                    Optional mods
                </h2>
                <ABox
                    rel="noreferrer"
                    target="_blank"
                    href="https://steamcommunity.com/sharedfiles/filedetails/?id=3596006846"
                >
                    <ButtonBoxRow>
                        <p>Realistic mirror FoV</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Subscribe
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>
                <ABox
                    rel="noreferrer"
                    target="_blank"
                    href="https://steamcommunity.com/sharedfiles/filedetails/?id=3370862855"
                >
                    <ButtonBoxRow>
                        <p>Realistic weather system</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Subscribe
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>
                <ABox
                    rel="noreferrer"
                    target="_blank"
                    href="https://steamcommunity.com/sharedfiles/filedetails/?id=2980935675"
                >
                    <ButtonBoxRow>
                        <p>Better raindrops</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Subscribe
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>
                <ABox rel="noreferrer" target="_blank" href="https://cdn.realsgii2.dev/archive/ats/GoogleMaps.scs">
                    <ButtonBoxRow>
                        <p>Google Maps reskin</p>
                        <div style={{ flex: 1 }} />
                        <StaticButton variant={"text"} style={{ margin: -8 }}>
                            Download
                        </StaticButton>
                    </ButtonBoxRow>
                </ABox>

                <h2 style={{ fontSize: 14, fontWeight: 500, marginBottom: 6, color: "rgba(255, 255, 255, 0.6)" }}>
                    Required mod order
                </h2>
                <ol className={styles.ol}>
                    <li>Real companies, gas stations &amp; billboards</li>
                    <li>Driveable AI</li>
                    <li>Equal Day / Night length</li>
                    <li>Advanced SCS Traffic (1.56 UPDATE)</li>
                    <li>Realistic AI traffic behavior</li>
                    <li>Edison BDE</li>
                    <li>Hermelinen Branding</li>
                    <li>IRL Trailer Skin Pack</li>
                    <li>Realistic Vehicle Lights Mod v7.4 (by Frkn64)</li>
                    <li>Real Tires Mod</li>
                    <li>SiSL's Mega Pack</li>
                    <li>RealSGII2 Megapack</li>
                </ol>
            </article>
        </Theme>
    );
}
