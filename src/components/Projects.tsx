const projects = [
  {
    title: "Secret Santa Hub",
    year: "2024",
    description: "A full-stack Secret Santa platform with participant matching, exclusions, and email notifications. The FastAPI backend is containerized with Docker, deployed on DigitalOcean behind Nginx with Let's Encrypt, and shipped through GitHub Actions CI/CD.",
    tech: ["Next.js", "FastAPI", "Python", "Docker", "DigitalOcean", "Nginx", "GitHub Actions"],
  },
  {
    title: "Rust Web Scraper",
    year: "Archived",
    description: "A command-line tool that finds the lowest price for a search term on a price comparison site.",
    tech: ["Rust", "Cargo", "Web Scraping", "CLI"],
  },
];

const nestedSetExample = {
  title: "Nested set tree model",
  tree: [
    "Root (1,30)",
    "|-- Orders (2,15)",
    "|   |-- EU (3,8)",
    "|   |   |-- Order 1 (4,5)",
    "|   |   `-- Order 2 (6,7)",
    "|   `-- US (9,14)",
    "|       |-- Order 1 (10,11)",
    "|       `-- Order 2 (12,13)",
    "`-- Returns (16,29)",
    "    |-- Open (17,22)",
    "    |   |-- Order 1 (18,19)",
    "    |   `-- Order 2 (20,21)",
    "    `-- Closed (23,28)",
    "        |-- Order 1 (24,25)",
    "        `-- Order 2 (26,27)",
  ],
  rows: [
    { node: "Root", left: 1, right: 30 },
    { node: "Orders", left: 2, right: 15 },
    { node: "EU", left: 3, right: 8 },
    { node: "EU / Order 1", left: 4, right: 5 },
    { node: "EU / Order 2", left: 6, right: 7 },
    { node: "US", left: 9, right: 14 },
    { node: "US / Order 1", left: 10, right: 11 },
    { node: "US / Order 2", left: 12, right: 13 },
    { node: "Returns", left: 16, right: 29 },
    { node: "Open", left: 17, right: 22 },
    { node: "Open / Order 1", left: 18, right: 19 },
    { node: "Open / Order 2", left: 20, right: 21 },
    { node: "Closed", left: 23, right: 28 },
    { node: "Closed / Order 1", left: 24, right: 25 },
    { node: "Closed / Order 2", left: 26, right: 27 },
  ],
  query: "SELECT node FROM order_tree WHERE `left` > 9 AND `right` < 14 ORDER BY `left`;",
};

const Projects = () => (
  <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Projects</h2>
    <div className="project-list">
      {projects.map(({ title, year, description, tech }) => (
        <article key={title}>
          <h3>{title}</h3>
          <p className="project-meta">{year} · {tech.join(", ")}</p>
          <p>{description}</p>
        </article>
      ))}
    </div>
    <details className="case-study">
      <summary>Case study: {nestedSetExample.title}</summary>
      <p>
        Each node gets two numbers, one when we enter it and one when we leave.
        All descendants sit between those numbers. For example, the US branch spans
        9 to 14, so one range query finds both orders without walking the tree.
      </p>
      <pre><code>{nestedSetExample.query}</code></pre>
      <div className="example">
        <pre aria-label="Order hierarchy">{nestedSetExample.tree.join("\n")}</pre>
        <table>
          <thead><tr><th>Node</th><th>Left</th><th>Right</th></tr></thead>
          <tbody>
            {nestedSetExample.rows.map(({ node, left, right }) => (
              <tr key={node} className={left > 9 && right < 14 ? "match" : undefined}>
                <th scope="row">{node}</th><td>{left}</td><td>{right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  </section>
);

export default Projects;
