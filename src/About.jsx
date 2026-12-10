function About() {
  const skills = [
  "Mendengarkan Musik",
  "Menonton Film",
  "Mencoba Hal Baru",
  "Beradaptasi",
  "Mengatur Waktu"
];

  return (
    <section className="about">
      <h2>Tentang Saya</h2>

      <p>
        Saya senang mendengarkan musik, menonton film, dan menghabiskan waktu dengan melakukan hal-hal yang saya sukai.
      </p>

      <h3>Skills</h3>

      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      {skills.length > 0 ? (
        <p>Saya senang mencoba berbagai hal baru dan terus belajar untuk mengembangkan diri.</p>
      ) : (
        <p>Belum ada skills.</p>
      )}
    </section>
  );
}

export default About;