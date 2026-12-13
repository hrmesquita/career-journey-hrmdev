import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const experiences = [
  {
    company: "MaioLabs",
    role: "AI & Software Engineer",
    arrangement: "Contract · Remote",
    period: "Jul 2026 – Present",
    summary: "I built an MCP server that requires human approval before an AI agent makes a change. I also designed tenant isolation for a security operations platform and provisioned AWS infrastructure with Terraform.",
    highlights: [
      "Worked directly with the client and a three-engineer team to turn requirements into technical priorities, weigh trade-offs and deliver backend features.",
      "Gave agents scoped tokens and OAuth 2.1 remote access. Built tools for people to track spending and steer agents while they run.",
      "Designed tenant isolation, role-based access and a tenant hierarchy for a security operations platform. Replaced the demo login with Keycloak SSO, MFA, tenant-specific sign-in and emergency access.",
      "Built an OpenID Connect proxy with Keycloak, PKCE, pushed authorization requests, encrypted token storage, back-channel logout and per-project roles. Documented the API and architecture decisions.",
      "Provisioned AWS staging and production environments with Terraform, ECS and managed PostgreSQL. Pinned tool versions and integrated structured logs, Sentry and health checks into delivery pipelines.",
      "Led an OWASP Top 10 review and added audit trails, security headers, rate limits and timing-safe checks. Removed embedded secrets and protected stored credentials with key wrapping and scripted rotation.",
      "Built a cached API for the frontend and a background worker for ticket syncs and backfills. Migrated healthcare files to Google Cloud Storage with GDPR controls and mandatory malware scans.",
      "Automated builds and releases across products with GitHub Actions, release channels, Git hooks, size and import checks, and Bruno API tests.",
    ],
  },
  {
    company: "Indra via CodeWin",
    role: "Software Engineer",
    period: "Jun 2024 – Jun 2026",
    summary: "Built Java and Spring Boot services for a port logistics platform. Maintained over 85% automated test coverage through frequent releases.",
    highlights: [
      "Integrated external client APIs and built REST endpoints for port operations. Owned the data flow from ingestion and transformation to storage and retrieval.",
      "Worked with analysts and client teams to resolve integration issues and used QA feedback to guide releases.",
    ],
  },
  {
    company: "Critical TechWorks",
    role: "Software Engineer",
    period: "Mar 2023 – Mar 2024",
    summary: "Built a high-throughput Quarkus service for communication between distributed systems. A benchmark revealed a roughly 32% performance difference between JSON deserialization strategies.",
    highlights: [
      "Used the benchmark to guide the implementation. Designed a nested set model to query deeply nested JSON and processed ingestion, validation and storage asynchronously.",
      "Maintained over 85% unit and integration test coverage. Built Jenkins and Docker pipelines and ran services on Kubernetes across test, integration and production environments.",
    ],
  },
];

const Experience = () => {
  const [expanded, setExpanded] = useState<string[]>([]);
  const allOpen = expanded.length === experiences.length;

  return (
    <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
      <div className="section-head">
        <h2 id="experience-title">Experience</h2>
        <button onClick={() => setExpanded(allOpen ? [] : experiences.map(job => job.company))}>
          {allOpen ? "Collapse all" : "Expand all"}
          {allOpen ? <Minus size={17} aria-hidden /> : <Plus size={17} aria-hidden />}
        </button>
      </div>
      {experiences.map(({ company, period, role, arrangement, summary, highlights }, index) => {
        const open = expanded.includes(company);
        const detailsId = `details-${index}`;
        return (
          <article key={company} className="job">
            <p className="period">{period}</p>
            <div>
              <h3>
                <button
                  aria-expanded={open}
                  aria-controls={detailsId}
                  onClick={() => setExpanded(current => open
                    ? current.filter(name => name !== company)
                    : [...current, company]
                  )}
                >
                  {company}
                  {open ? <Minus aria-hidden /> : <Plus aria-hidden />}
                </button>
              </h3>
              <p className="role">{role}{arrangement && <span>{arrangement}</span>}</p>
              <p className="summary">{summary}</p>
              <div id={detailsId} className="job-details" aria-hidden={!open}>
                <ul>
                  {highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
};

export default Experience;
