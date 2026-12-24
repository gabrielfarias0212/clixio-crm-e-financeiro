import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchGuestData, GuestData, shortCoupleName } from "@/utils/supabase/portal";

const C = { white:"#FFFFFF", cream:"#FAFAF8", gold:"#C9A96E", goldLight:"#F0E8D8",
  text:"#1A1A18", textMid:"#5C5A54", textLight:"#9B9890", border:"#E8E4DC", dark:"#1A1A18" };

function formatDateBR(d?: string | null): string {
  const m = (d ?? "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return "";
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
    .toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export default function GuestPortal() {
  const { token } = useParams<{ token: string }>();
  const [state, setState] = useState<"loading" | "found" | "not_found">("loading");
  const [data, setData] = useState<GuestData | null>(null);

  useEffect(() => {
    if (!token) { setState("not_found"); return; }
    fetchGuestData(token).then(d => { if (d) { setData(d); setState("found"); } else setState("not_found"); });
  }, [token]);

  const fonts = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0} body{font-family:'DM Sans',sans-serif}
    @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}`;
  const f = (delay: number): React.CSSProperties => ({ opacity:0, animation:`fadeUp 0.6s ${delay}s ease forwards` });

  if (state === "loading") return (
    <div style={{ minHeight:"100vh", background:C.cream, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <p style={{ fontFamily:"sans-serif", fontSize:13, color:C.textLight }}>Carregando...</p>
    </div>
  );

  if (state === "not_found" || !data) return (
    <div style={{ minHeight:"100vh", background:C.cream, display:"flex", alignItems:"center", justifyContent:"center", padding:20, textAlign:"center" }}>
      <style>{fonts}</style>
      <div>
        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, color:C.text, marginBottom:8 }}>Link não encontrado</p>
        <p style={{ fontSize:13, color:C.textLight }}>Peça aos noivos para enviarem o link novamente.</p>
      </div>
    </div>
  );

  const couple = shortCoupleName(data.coupleName);
  const date = formatDateBR(data.weddingDate);
  const cover = data.coverUrl;
  const digits = (data.phone ?? "").replace(/\D/g, "");
  const wa = digits.length >= 10
    ? `https://wa.me/${digits.startsWith("55") ? digits : "55" + digits}?text=${encodeURIComponent("Olá! Vi as fotos do casamento de " + couple + " e gostaria de conversar sobre o meu evento.")}`
    : null;

  return (
    <div style={{ minHeight:"100vh", background:C.cream, color:C.text }}>
      <style>{fonts}</style>
      <div style={{ background:C.white, borderBottom:`1px solid ${C.border}`, padding:"16px 24px", display:"flex", justifyContent:"center" }}>
        {data.avatarUrl
          ? <img src={data.avatarUrl} alt={data.studioName} style={{ height:32, maxWidth:160, objectFit:"contain" }} />
          : <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, letterSpacing:"0.08em", textTransform:"uppercase" }}>{data.studioName}</span>}
      </div>

      <div style={{ padding:"64px 20px 56px", textAlign:"center", position:"relative", overflow:"hidden", background: cover ? "transparent" : C.white, borderBottom:`1px solid ${C.border}` }}>
        {cover && <>
          <div style={{ position:"absolute", inset:0, backgroundImage:`url(${cover})`, backgroundSize:"cover", backgroundPosition:"center", filter:"blur(3px) brightness(0.38)", transform:"scale(1.05)" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.55))" }} />
        </>}
        <p style={{ position:"relative", fontSize:11, letterSpacing:"0.14em", textTransform:"uppercase", marginBottom:16, color: cover ? "rgba(255,255,255,0.7)" : C.textLight, ...f(0.1) }}>Fotos do casamento</p>
        <h1 style={{ position:"relative", fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(36px,7vw,52px)", fontWeight:300, lineHeight:1.15, marginBottom:8, color: cover ? "#fff" : C.text, ...f(0.2) }}>{couple}</h1>
        {date && <p style={{ position:"relative", fontSize:13, color: cover ? "rgba(255,255,255,0.65)" : C.textLight, ...f(0.3) }}>{date}</p>}
        <p style={{ position:"relative", maxWidth:440, margin:"28px auto 0", fontFamily:"'Cormorant Garamond',serif", fontSize:20, fontWeight:300, fontStyle:"italic", lineHeight:1.6, color: cover ? "rgba(255,255,255,0.85)" : C.textMid, ...f(0.45) }}>
          Foi uma celebração linda, e você fez parte dela. Aqui estão as fotos para reviver cada momento.
        </p>
        <div style={{ position:"relative", width:40, height:1, margin:"28px auto 0", background:C.gold, ...f(0.55) }} />
      </div>

      <div style={{ maxWidth:520, margin:"0 auto", padding:"40px 20px 72px", fontFamily:"'DM Sans',sans-serif" }}>
        {data.deliveryLink ? (
          <a href={data.deliveryLink} target="_blank" rel="noopener noreferrer"
            style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:C.dark, borderRadius:16, padding:"26px 28px", textDecoration:"none", ...f(0.6) }}>
            <div>
              <p style={{ fontSize:10, letterSpacing:"0.14em", textTransform:"uppercase", color:C.gold, marginBottom:6 }}>Galeria</p>
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, fontWeight:400, color:C.white, lineHeight:1.15, marginBottom:4 }}>Ver as fotos</p>
              <p style={{ fontSize:12, color:"rgba(255,255,255,0.6)" }}>Veja e baixe suas fotos favoritas</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.gold} strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        ) : (
          <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:16, padding:"32px 24px", textAlign:"center", ...f(0.6) }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, color:C.text, marginBottom:8 }}>As fotos estão chegando</p>
            <p style={{ fontSize:13, color:C.textMid, lineHeight:1.6 }}>Os noivos ainda estão recebendo as fotos. Volte em breve, vale a espera!</p>
          </div>
        )}

        {wa && (
          <div style={{ textAlign:"center", marginTop:48, ...f(0.75) }}>
            <p style={{ fontSize:11, letterSpacing:"0.12em", textTransform:"uppercase", color:C.textLight, marginBottom:8 }}>Vai se casar em breve?</p>
            <a href={wa} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, color:C.text, textDecoration:"underline", textDecorationColor:C.gold, textUnderlineOffset:5 }}>
              Vamos conversar sobre o seu dia
            </a>
          </div>
        )}
        <p style={{ textAlign:"center", marginTop:48, fontFamily:"'Cormorant Garamond',serif", fontSize:14, letterSpacing:"0.08em", textTransform:"uppercase", color:C.textLight }}>{data.studioName}</p>
      </div>
    </div>
  );
}
