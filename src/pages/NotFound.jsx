import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{minHeight:"calc(100vh - 64px)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",textAlign:"center",padding:"48px 24px"}}>
      <img src="/meybean-logo.png" alt="Meybean" style={{height:"80px",marginBottom:"32px",opacity:0.3}} />
      <p style={{fontSize:"10px",letterSpacing:"4px",color:"var(--gold)",textTransform:"uppercase",marginBottom:"12px"}}>404</p>
      <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"48px",fontWeight:400,color:"var(--black)",marginBottom:"16px"}}>Page not found.</h1>
      <p style={{fontSize:"14px",color:"var(--mid)",marginBottom:"36px",maxWidth:"360px",lineHeight:1.8}}>Looks like this page got lost between the farm and the cup.</p>
      <button className="btn-primary" onClick={() => navigate("/")}>Back to home</button>
    </div>
  );
}
