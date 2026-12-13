const education = [
  {
    title: "Java Foundations Associate",
    institution: "Oracle",
    year: "2024",
  },
  {
    title: "Cypher Fundamentals",
    institution: "Neo4j",
    year: "2023",
  },
  {
    title: "Apache Kafka for Absolute Beginners",
    institution: "Udemy",
    year: "2023",
  },
  {
    title: "Cybersecurity 101",
    institution: "Code For All_",
    year: "2023",
  },
  {
    title: "Software Development Bootcamp",
    institution: "Code For All_",
    year: "2022",
  },
];

const Education = () => (
  <section className="portfolio-section" id="education" aria-labelledby="education-title">
    <h2 id="education-title">Education &amp; certifications</h2>
    <ul className="qualifications">
      {education.map(({ title, institution, year }) => (
        <li key={title}>
          <span>{year}</span>
          <strong>{title}</strong>
          <span>{institution}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default Education;
