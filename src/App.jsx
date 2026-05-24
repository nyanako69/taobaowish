export default function App() {
  const items = [
    {
      title: "Velvet Moon Dress",
      store: "Night Garden",
      price: "¥168",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Lace Cathedral Top",
      store: "Black Swan Atelier",
      price: "¥92",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Victorian Moon Bag",
      store: "Grimoire Boutique",
      price: "¥128",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <h1 style={styles.logo}>TAOBAO</h1>
        <p style={styles.subtitle}>whimsigoth archive</p>

        <div style={styles.menu}>
          <div style={styles.menuItem}>wishlist</div>
          <div style={styles.menuItem}>purchased</div>
          <div style={styles.menuItem}>winter</div>
          <div style={styles.menuItem}>dark romance</div>
        </div>

        <div style={styles.budget}>
          <p>Total (CNY)</p>
          <h2>¥788</h2>

          <p>Estimated (BRL)</p>
          <h3>R$612</h3>
        </div>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Dream Closet</h1>
            <p style={styles.desc}>
              fashion archive & shopping wishlist
            </p>
          </div>

          <div style={styles.inputRow}>
            <input
              placeholder="paste taobao link..."
              style={styles.input}
            />

            <button style={styles.button}>
              Add item
            </button>
          </div>
        </div>

        <div style={styles.grid}>
          {items.map((item) => (
            <div key={item.title} style={styles.card}>
              <img
                src={item.image}
                style={styles.image}
              />

              <div style={styles.cardContent}>
                <div style={styles.cardTop}>
                  <div>
                    <h3 style={styles.cardTitle}>
                      {item.title}
                    </h3>

                    <p style={styles.store}>
                      {item.store}
                    </p>
                  </div>

                  <span style={styles.price}>
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f0d14",
    color: "#ead9df",
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "24px",
    padding: "24px",
    fontFamily: "serif",
  },

  sidebar: {
    background: "#17131f",
    border: "1px solid #3b3147",
    borderRadius: "28px",
    padding: "24px",
  },

  logo: {
    color: "#d8a7bb",
    fontSize: "42px",
    margin: 0,
  },

  subtitle: {
    color: "#99879b",
    fontStyle: "italic",
  },

  menu: {
    marginTop: "40px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  menuItem: {
    background: "#221b2c",
    padding: "14px",
    borderRadius: "16px",
  },

  budget: {
    marginTop: "50px",
  },

  main: {
    background: "#17131f",
    border: "1px solid #3b3147",
    borderRadius: "28px",
    padding: "24px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "30px",
  },

  title: {
    fontSize: "48px",
    color: "#d8a7bb",
    margin: 0,
  },

  desc: {
    color: "#99879b",
  },

  inputRow: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },

  input: {
    background: "#241d30",
    border: "1px solid #4b3c5f",
    borderRadius: "16px",
    padding: "14px",
    color: "white",
    width: "260px",
  },

  button: {
    background: "#6a4d65",
    color: "white",
    border: "none",
    borderRadius: "16px",
    padding: "14px 20px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
  },

  card: {
    background: "#211a2b",
    borderRadius: "24px",
    overflow: "hidden",
    border: "1px solid #3d324b",
  },

  image: {
    width: "100%",
    height: "360px",
    objectFit: "cover",
  },

  cardContent: {
    padding: "18px",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
  },

  cardTitle: {
    margin: 0,
    fontSize: "22px",
  },

  store: {
    color: "#99879b",
  },

  price: {
    color: "#e7c2d0",
  },
};