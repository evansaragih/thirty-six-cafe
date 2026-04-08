"use client";
import { useState } from "react";

const imgHero = "https://www.figma.com/api/mcp/asset/9c5b133b-eded-4458-91c6-b6dd36139106";
const imgFavDish1 = "https://www.figma.com/api/mcp/asset/56c48b78-6735-4796-ab3a-3f8756e831c3";
const imgFavDish2 = "https://www.figma.com/api/mcp/asset/2a937e7a-9d9f-4145-84e3-d59c879b3271";
const imgFavDish3 = "https://www.figma.com/api/mcp/asset/0542fc7e-e571-48b0-a7a5-a7f7ff553bcc";
const imgMenu1 = "https://www.figma.com/api/mcp/asset/c840e44e-e196-4692-b155-61d8e7670c77";
const imgMenu2 = "https://www.figma.com/api/mcp/asset/1bd187bf-4c97-45c8-acc9-f84fab95f515";
const imgMenu3 = "https://www.figma.com/api/mcp/asset/62a84b0a-27d4-4059-b0c3-7a6ffacbedb7";
const imgMenu4 = "https://www.figma.com/api/mcp/asset/69360f68-a51a-4619-b8d3-22ec943546d0";
const imgMenu5 = "https://www.figma.com/api/mcp/asset/d10ad0f5-53e7-45d0-9b79-91d7c1c649f6";
const imgMenu6 = "https://www.figma.com/api/mcp/asset/8e1f01df-fa4f-4572-a26b-282528ff0354";

const menuCategories = ["Main Dishes", "Breakfast Set", "Brunch", "Lunch Set", "Pizza", "Drinks & Vines"];

const menuItems = [
  { img: imgMenu1, name: "USDA Prime Tenderloin", price: 60, desc: "Juicy prime tenderloin steak, expertly grilled and served with seasonal vegetables and by your choice of delectable sauces." },
  { img: imgMenu4, name: "Italian Braciola", price: 60, desc: "Tender beef rolls filled with cheese, herbs, and prosciutto, slow-cooked in rich tomato sauce." },
  { img: imgMenu2, name: "Herb-Infused Grilled Chicken", price: 60, desc: "Tender chicken breast marinated with aromatic herbs, expertly grilled to perfection." },
  { img: imgMenu5, name: "Chicken with Garlic Potatoes", price: 60, desc: "Tender herb-roasted chicken served with savory garlic-infused potatoes, a comforting and flavorful combination." },
  { img: imgMenu3, name: "Succulent Beef Brisket", price: 60, desc: "Tender beef brisket slow-cooked to perfection, served with a rich and savory jus." },
  { img: imgMenu6, name: "Teriyaki Glazed Beef", price: 60, desc: "Juicy beef marinated in a flavorful teriyaki sauce, grilled to perfection and served with steamed rice." },
];

const favDishes = [
  { img: imgFavDish1, name: "Prime Sirloin Steak", desc: "Tender sirloin steak, expertly grilled to perfection, served with a medley of seasonal vegetables and accompanied by a rich red wine reduction sauce." },
  { img: imgFavDish2, name: "Crispy Shrimp Spring Rolls", desc: "Delicate shrimp spring rolls filled with fresh vegetables and herbs, perfectly fried to a golden crisp. Served with a zesty dipping sauce for a delightful appetizer." },
  { img: imgFavDish3, name: "Savory Chinese Porridge", desc: "A comforting bowl of traditional Chinese porridge simmered to perfection, enriched with tender meats or seafood, and garnished with fragrant herbs." },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Main Dishes");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main style={{ background: "#f6f6f6", minHeight: "100vh", overflowX: "hidden", fontFamily: "sans-serif" }}>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(246,246,246,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "16px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--font-darlington)", color: "#2f3946", fontSize: 28, letterSpacing: "-0.5px" }}>Timberwood Cafe</span>

          <div style={{ display: "flex", gap: 48 }} className="desktop-nav">
            {["ABOUT US", "PROMO", "REVIEWS"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "")}`} style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#2f3946", fontSize: 16, textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#736b15")}
                onMouseLeave={e => (e.currentTarget.style.color = "#2f3946")}>
                {item}
              </a>
            ))}
          </div>

          <a href="#reservation" style={{ display: "flex", alignItems: "center", gap: 12, border: "1px solid #736b15", borderRadius: 64, padding: "12px 28px", fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#736b15", fontSize: 16, textDecoration: "none", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#736b15"; (e.currentTarget as HTMLElement).style.color = "white"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#736b15"; }}
            className="desktop-cta">
            Reservation
            <ArrowRight />
          </a>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: "none", flexDirection: "column", gap: 6, background: "none", border: "none", cursor: "pointer", padding: 4 }} className="hamburger">
            <span style={{ display: "block", width: 24, height: 2, background: "#2f3946", transition: "all 0.3s", transform: mobileMenuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }}/>
            <span style={{ display: "block", width: 24, height: 2, background: "#2f3946", transition: "all 0.3s", opacity: mobileMenuOpen ? 0 : 1 }}/>
            <span style={{ display: "block", width: 24, height: 2, background: "#2f3946", transition: "all 0.3s", transform: mobileMenuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }}/>
          </button>
        </div>

        {mobileMenuOpen && (
          <div style={{ background: "#f6f6f6", borderTop: "1px solid #e5e5e5", padding: "24px 24px", display: "flex", flexDirection: "column", gap: 24 }}>
            {["ABOUT US", "PROMO", "REVIEWS"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "")}`} style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#2f3946", fontSize: 18, textDecoration: "none" }} onClick={() => setMobileMenuOpen(false)}>{item}</a>
            ))}
            <a href="#reservation" style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid #736b15", borderRadius: 64, padding: "12px 28px", fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#736b15", fontSize: 16, textDecoration: "none", width: "fit-content" }} onClick={() => setMobileMenuOpen(false)}>Reservation</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", paddingTop: 120, minHeight: "100vh", display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", right: 0, top: 117, width: "clamp(300px, 44%, 568px)", height: 715, overflow: "hidden" }} className="hero-img-wrap">
          <img src={imgHero} alt="Restaurant interior" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", transform: "scale(1.05)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #f6f6f6 0%, rgba(246,246,246,0.3) 40%, transparent 100%)" }} className="hero-overlay" />
        </div>

        <div style={{ position: "absolute", background: "#c69b62", height: 49, left: 634, top: 173, width: 211, zIndex: 10 }} className="accent-bar" />
        <span style={{ position: "absolute", fontFamily: "var(--font-darlington)", color: "white", fontSize: 72, left: 664, top: 149, zIndex: 20, whiteSpace: "nowrap" }} className="orchard-label">Orchard</span>

        <div style={{ position: "relative", zIndex: 10, padding: "0 48px", maxWidth: 620, marginTop: 80 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 32, marginBottom: 4 }}>
                <div style={{ height: 1, width: 130, background: "#2f3946" }} className="hero-line" />
                <h1 style={{ fontFamily: "var(--font-darlington)", color: "#2f3946", fontSize: "clamp(36px, 5vw, 72px)", lineHeight: 1.1, whiteSpace: "nowrap", margin: 0 }}>Elevate your</h1>
              </div>
              <h2 style={{ fontFamily: "var(--font-abhaya)", fontWeight: 700, color: "#2f3946", fontSize: "clamp(36px, 5vw, 72px)", lineHeight: 1.1, margin: 0 }}>Dining Experience</h2>
            </div>
            <p style={{ fontFamily: "var(--font-alpino)", color: "#878787", fontSize: 16, lineHeight: 1.6, maxWidth: 548, margin: 0 }}>
              Savor every moment from sunrise to sunset at The Thirty Six. Indulge in exquisite breakfasts, delightful lunches, and unforgettable dinners crafted with passion and precision.
            </p>
            <a href="#menu" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(115,107,21,0.8)", border: "1px solid #878787", borderRadius: 64, padding: "14px 32px", fontFamily: "var(--font-alpino)", fontWeight: 300, color: "white", fontSize: 16, textDecoration: "none", width: "fit-content", transition: "background 0.3s" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "#736b15")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "rgba(115,107,21,0.8)")}>
              Discover our menu
            </a>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 32, left: 0, display: "flex", gap: 32, padding: "0 48px", fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#878787", fontSize: 16 }}>
          {["Instagram", "Facebook", "TikTok"].map(s => (
            <span key={s} style={{ cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "#2f3946")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "#878787")}>{s}</span>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section style={{ padding: "80px 24px", display: "flex", justifyContent: "center" }}>
        <p style={{ fontFamily: "var(--font-abhaya)", color: "#2f3946", fontSize: "clamp(24px, 3.5vw, 48px)", textAlign: "center", lineHeight: 1.35, maxWidth: 694, margin: 0 }}>
          {`"Good food is all the sweeter when shared with `}
          <span style={{ fontFamily: "var(--font-darlington)" }}>Good Friends</span>
          {"."}"
        </p>
      </section>

      {/* OUR FAVORITE DISH */}
      <section id="aboutus" style={{ padding: "48px 48px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32, marginTop: 32, flexShrink: 0 }} className="fav-sidebar">
            <div style={{ width: 1, height: 119, background: "#2f3946" }} />
            <div style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", whiteSpace: "nowrap" }}>
              <p style={{ fontFamily: "var(--font-abhaya)", color: "#2f3946", fontSize: 38, margin: 0 }}>
                Our <span style={{ fontFamily: "var(--font-darlington)" }}>Favorite Dish</span>
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, flex: 1 }}>
            {favDishes.map((dish, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ overflow: "hidden", height: 384 }}>
                  <img src={dish.img} alt={dish.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s" }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")} />
                </div>
                <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 500, color: "#2f3946", fontSize: 22, textTransform: "uppercase", margin: 0 }}>{dish.name}</p>
                <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#878787", fontSize: 16, lineHeight: 1.6, margin: 0 }}>{dish.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" style={{ padding: "80px 48px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "right", opacity: 0.15, marginBottom: 8, overflow: "hidden" }} className="menu-watermark">
          <span style={{ fontFamily: "var(--font-darlington)", fontSize: "clamp(48px, 7vw, 96px)", color: "#000" }}>Our menu</span>
        </div>

        <p style={{ fontFamily: "var(--font-abhaya)", color: "#2f3946", fontSize: "clamp(28px, 3.5vw, 48px)", lineHeight: 1.3, margin: "0 0 40px 0" }}>
          Have a look inside of our<br />
          <span style={{ fontFamily: "var(--font-darlington)" }}>Delicious</span>{" Menu"}
        </p>

        {/* Category pills */}
        <div id="promo" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
          {menuCategories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{ padding: "14px 32px", borderRadius: 64, border: "1px solid #878787", fontFamily: "var(--font-alpino)", fontWeight: 300, fontSize: 16, cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.3s",
                background: activeCategory === cat ? "rgba(0,0,0,0.8)" : "transparent",
                color: activeCategory === cat ? "white" : "#2f3946" }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px 64px" }}>
          {menuItems.map((item, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ overflow: "hidden", height: "clamp(220px, 25vw, 384px)" }}>
                <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s" }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")} />
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 500, color: "#2f3946", fontSize: 20, textTransform: "uppercase", margin: 0 }}>{item.name}</p>
                  <p style={{ fontFamily: "var(--font-abhaya)", color: "#000", fontSize: 44, margin: 0, lineHeight: 1 }}>{item.price}</p>
                </div>
                <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "#878787", fontSize: 16, lineHeight: 1.6, maxWidth: 400, margin: "0 0 16px 0" }}>{item.desc}</p>
                <div style={{ height: 1, background: "#d5d5d5" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48 }}>
          <button style={{ display: "inline-flex", alignItems: "center", gap: 16, border: "1px solid #878787", borderRadius: 64, padding: "14px 32px", fontFamily: "var(--font-alpino)", fontWeight: 300, fontSize: 16, color: "#2f3946", background: "transparent", cursor: "pointer", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#2f3946"; (e.currentTarget as HTMLElement).style.color = "white"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#2f3946"; }}>
            Discover All Menu
            <ArrowRight />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="reservation" style={{ background: "#010101", padding: "80px 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p style={{ fontFamily: "var(--font-abhaya)", color: "white", fontSize: 20, margin: 0 }}>Timberwood Cafe</p>
              <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "white", fontSize: 16, lineHeight: 1.7, maxWidth: 214, margin: 0 }}>
                57 Eng Hoon Street Tiong Bahru Estate #01-88 Block 57, Singapore 160057 Singapore
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-darlington)", color: "white", fontSize: 32, margin: 0 }}>Timberwood Cafe</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p style={{ fontFamily: "var(--font-abhaya)", color: "white", fontSize: 20, margin: 0 }}>Catering or Reservation?</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: "white", flexShrink: 0 }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.549 4.122 1.508 5.858L.057 23.204c-.07.254.175.488.427.404l5.514-1.772A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.92 0-3.713-.52-5.247-1.424l-.375-.22-3.876 1.246 1.268-3.757-.243-.386A9.798 9.798 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182c5.422 0 9.818 4.396 9.818 9.818 0 5.422-4.396 9.818-9.818 9.818z"/></svg>
                  <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "white", fontSize: 16, margin: 0 }}>+62 853 6159 0313</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: "white", flexShrink: 0 }}><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "white", fontSize: 16, margin: 0 }}>info@timberwoodcafe.com</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid #222", paddingTop: 24 }}>
            <p style={{ fontFamily: "var(--font-alpino)", fontWeight: 300, color: "white", fontSize: 10, margin: 0 }}>
              Copyright ©️ 2024. Hyge Design Team. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;700&display=swap');
        
        :root {
          --font-darlington: 'Darlington Demo', 'Abhaya Libre', Georgia, serif;
          --font-abhaya: 'Abhaya Libre', Georgia, serif;
          --font-alpino: 'Alpino', 'Abhaya Libre', Georgia, sans-serif;
        }

        * { box-sizing: border-box; }
        body { margin: 0; }
        
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .hamburger { display: flex !important; }
          .hero-img-wrap { width: 100% !important; height: 400px !important; top: 0 !important; opacity: 0.35; }
          .hero-overlay { background: linear-gradient(to bottom, #f6f6f6 0%, rgba(246,246,246,0.5) 50%, #f6f6f6 100%) !important; }
          .accent-bar { display: none !important; }
          .orchard-label { display: none !important; }
          .hero-line { display: none !important; }
          .fav-sidebar { display: none !important; }
          .menu-watermark { display: none !important; }
          section, footer { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </main>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
      <path d="M12 1L19 8L12 15M1 8H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
