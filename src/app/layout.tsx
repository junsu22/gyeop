import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
export const metadata: Metadata = { title:"겹 GYEOP. — 오늘의 공기를 겹쳐 입습니다", description:"아침과 밤 사이, 오늘의 레이어링을 제안합니다." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ko"><body><SiteHeader/>{children}<footer className="footer"><div className="wrap" style={{display:"flex",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}><span><span className="wordmark footer-wordmark">GYEOP.</span> · 오늘의 공기를 겹쳐 입습니다.</span><span>매일의 온도에 맞춰</span></div></footer></body></html> }
