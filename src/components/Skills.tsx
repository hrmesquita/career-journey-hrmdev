const skillCategories = [
  ["Languages", "TypeScript, Java, Python, Go, SQL, JavaScript"],
  ["Backend", "Bun, Elysia, Spring Boot, Quarkus, REST, OpenAPI, microservices, event-driven systems"],
  ["Cloud platforms", "AWS, Azure, Google Cloud, Hetzner, OVHcloud, DigitalOcean"],
  ["Infrastructure & delivery", "Terraform, Kubernetes, Docker, GitHub Actions, Jenkins, Nginx, Sentry, high availability"],
  ["Security & identity", "Keycloak, OIDC, OAuth 2.1, RBAC, MFA, OWASP Top 10, tenant isolation"],
  ["Data", "PostgreSQL, Redis, Neo4j, MongoDB"],
  ["AI tooling", "MCP servers, agent permissions, human approvals, spend tracking"],
  ["Testing & performance", "Automated testing, Bruno, benchmarking, asynchronous processing"],
];

const Skills = () => (
  <section className="portfolio-section" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Skills &amp; tools</h2>
    <dl className="skills-list">
      {skillCategories.map(([name, skills]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{skills}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
