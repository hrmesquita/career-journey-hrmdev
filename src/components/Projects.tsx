import { useState } from "react";
import { ChevronDown, Database, SquareTerminal, Table2 } from "lucide-react";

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

const orderTree = [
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
];

const branches = orderTree.filter(row => row.right - row.left > 1);
const treeRows = orderTree.map(row => {
  const ancestors = branches.filter(parent => parent.left < row.left && parent.right > row.right);
  const guide = ancestors.map((parent, index) => {
    const child = ancestors[index + 1] ?? row;
    // The last child closes immediately before its parent in a nested set.
    const last = child.right === parent.right - 1;
    if (child === row) return last ? "└ " : "├ ";
    return last ? "  " : "│ ";
  }).join("");
  return { ...row, guide };
});

const NestedSetStudy = () => {
  const [expanded, setExpanded] = useState(false);
  const [selection, setSelection] = useState("US");
  const branch = branches.find(row => row.node === selection);
  const matches = treeRows.filter(row => row.left > branch.left && row.right < branch.right);

  return (
    <article className="case-study">
      <h3>
        <button
          aria-expanded={expanded}
          aria-controls="nested-set"
          onClick={() => setExpanded(open => !open)}
        >
          <SquareTerminal aria-hidden />
          <span><small>Case study</small>Nested set tree model</span>
          <ChevronDown aria-hidden />
        </button>
      </h3>
      <div id="nested-set" className="study-reveal" aria-hidden={!expanded}>
        <div className="study-content">
          <p>
            Give each node a number on the way in and another on the way out.
            Every descendant falls between those numbers. Choose a branch to see
            how one SQL query finds its descendants without walking the tree.
          </p>
          <div className="workspace">
            <div>
              <div className="query-bar">
                <span><Database size={16} aria-hidden /> SQL</span>
                <label>
                  Branch
                  <select value={selection} disabled={!expanded} onChange={event => setSelection(event.target.value)}>
                    {branches.map(({ node }) => <option key={node}>{node}</option>)}
                  </select>
                </label>
              </div>
              <pre className="query"><code>
                <span><b>SELECT</b> node</span>
                <span><b>FROM</b> order_tree</span>
                <span><b>WHERE</b> `left` &gt; <em>{branch.left}</em></span>
                <span>  <b>AND</b> `right` &lt; <em>{branch.right}</em></span>
                <span><b>ORDER BY</b> `left`;</span>
              </code></pre>
              <div className="query-results">
                <p role="status">Results · {matches.length} rows<span className="sr-only"> under {selection}</span></p>
                <ul>
                  {matches.map(({ node }) => <li key={node}>{node}</li>)}
                </ul>
              </div>
            </div>
            <table aria-label="Order hierarchy with nested set bounds">
              <thead>
                <tr>
                  <th><span><Table2 size={16} aria-hidden /> order_tree</span></th>
                  <th>left</th>
                  <th>right</th>
                </tr>
              </thead>
              <tbody>
                {treeRows.map(row => (
                  <tr key={row.node} className={matches.includes(row) ? "match" : undefined} aria-current={row.node === selection}>
                    <th scope="row" aria-label={row.node}>
                      <span aria-hidden className="tree-guide">{row.guide}</span>
                      {row.node.split(" / ").at(-1)}
                    </th>
                    <td>{row.left}</td>
                    <td>{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </article>
  );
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
    <NestedSetStudy />
  </section>
);

export default Projects;
