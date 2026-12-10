function Projects() {
  const projects = [
    {
      id: 1,
      nama: "My Daily Journal",
      deskripsi: "Catatan kegiatan dan pengalaman sehari-hari."
    },
    {
      id: 2,
      nama: "My Favorite Things",
      deskripsi: "Kumpulan hal yang saya sukai, seperti musik dan film."
    },
    {
      id: 3,
      nama: "My Personal Gallery",
      deskripsi: "Kumpulan foto dan momen berkesan."
    }
  ];

  return (
    <section className="projects">
      <h2>Proyek Saya</h2>

      {projects.map((project) => (
        <div className="project-card" key={project.id}>
          <h3>{project.nama}</h3>
          <p>{project.deskripsi}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;