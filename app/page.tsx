import Script from "next/script";
import { markup } from "./markup";

export default function Page() {
  const v = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "dev";
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <Script src="/js/gsap.min.js" strategy="afterInteractive" />
      <Script src="/js/ScrollTrigger.min.js" strategy="afterInteractive" />
      <Script src="/js/motion.js" strategy="afterInteractive" />
      <Script src={`/invite.js?v=${v}`} strategy="afterInteractive" />
    </>
  );
}
