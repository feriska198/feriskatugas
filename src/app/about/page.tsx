export default function AboutPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
        background: "linear-gradient(to right, #f5f3edff, #ee7ba4ff)", // gradasi biar manis
        position: "relative", // penting biar Home bisa diposisikan di pojok
      }}
    >
      {/* Tombol Home */}
      <a
        href="/"
        style={{
          position: "absolute",
          top: "1rem",
          right: "1rem",
          padding: "0.5rem 1rem",
          background: "#f569acff",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          boxShadow: "2px 2px 6px rgba(0, 0, 0, 0.2)",
        }}
      >
        Home
      </a>

      <section
        style={{
          display: "flex",
          alignItems: "center",
          gap: "2rem",
          maxWidth: "900px",
          background: "rgba(255, 255, 255, 0.9)",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "2px 2px 12px rgba(0,0,0,0.1)",
        }}
      >
        {/* Foto di kiri */}
        <img
          src="voto.jpg"
          alt="Feriska"
          style={{
            width: "220px",
            height: "300px",
            borderRadius: "50% / 40%", // bentuk oval memanjang
            objectFit: "cover",
            border: "3px solid #e496bcff",
            boxShadow: "2px 2px 10px rgba(0,0,0,0.2)",
          }}
        />

        {/* Biodata di kanan */}
        <div>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#333" }}>
            Biodata Singkatku
          </h1>
          <p style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
            <strong>Nama:</strong> Feriska Agustina Fitria
          </p>
          <p style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
            <strong>Sekolah:</strong> SMK Negeri 8 Malang
          </p>
          <p style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
            <strong>Jurusan:</strong> Rekayasa Perangkat Lunak (RPL)
          </p>
          <p style={{ fontSize: "1rem", marginTop: "1rem", color: "#555" }}>
            "hai selamat datang,tidak ada banyak yang bisa kalian lihat disini:)"
          </p>
        </div>
      </section>
    </main>
  );
}
