export const ADMIN_EMAIL = 'admin@learnpath.io'
export const ADMIN_PASS  = 'Admin@LP2024!'
export const ADMIN_NAME  = 'Platform Admin'

export const COURSES = [
  {
    id:'c1', title:'Systems of Development (SOD) Fundamentals',
    category:'SOD CORE', icon:'🏗️', color:'linear-gradient(135deg,#0f2027,#203a43)',
    difficulty:'beginner',
    desc:'Master the foundational principles of software systems development, architecture patterns, and development lifecycles.',
    lessons: [
      { id:'l1', title:'Introduction to Systems Development', duration:'15 min',
        content: `<h3>What is Systems Development?</h3><p>Systems Development is the process of creating, designing, and implementing computer-based systems to solve real-world problems. It encompasses everything from requirements analysis to deployment and maintenance.</p><div class="key-concept"><p>💡 A <strong>system</strong> is any set of interacting or interdependent components forming an integrated whole — working together toward a common goal.</p></div><h3>The Development Spectrum</h3><p>Modern systems development spans a wide range of activities. From small utility scripts to large enterprise platforms, every system follows core principles of analysis, design, implementation, and evaluation.</p><div class="code-block">// A simple system at its core:<br>INPUT → PROCESS → OUTPUT<br><br>// Example:<br>user_data → validate() → stored_record</div><h3>Why SOD Matters</h3><p>Without structured approaches to development, software projects fail at alarming rates — running over budget, behind schedule, and under-delivering. SOD gives teams the framework to succeed consistently.</p>` },
      { id:'l2', title:'SDLC: Software Development Life Cycle', duration:'20 min',
        content: `<h3>The SDLC Framework</h3><p>The Software Development Life Cycle (SDLC) is a structured process used to plan, create, test, and deliver information systems. It provides a methodical approach to system building.</p><h3>Core SDLC Phases</h3><p>Every robust SDLC includes these critical phases: Planning, Requirements Analysis, System Design, Implementation, Testing & QA, Deployment, and Maintenance.</p><div class="key-concept"><p>🔄 The SDLC is <strong>iterative</strong> — each phase feeds into the next, and feedback loops allow teams to refine requirements as understanding deepens.</p></div><h3>Waterfall vs Agile</h3><p>Traditional Waterfall follows a linear path through phases, while Agile embraces iterative sprints. Modern development often uses hybrid approaches, choosing the right tool for each context.</p><div class="code-block">Waterfall: Plan → Design → Build → Test → Deploy<br>Agile:     Sprint(Plan → Build → Test → Review) × N</div>` },
      { id:'l3', title:'Requirements Analysis & Documentation', duration:'18 min',
        content: `<h3>Gathering Requirements</h3><p>Requirements analysis is arguably the most critical phase of systems development. Poor requirements lead to systems that solve the wrong problems — no matter how well-built they are.</p><h3>Functional vs Non-Functional Requirements</h3><p>Functional requirements define what a system must do (e.g., "users must be able to log in"). Non-functional requirements define how well it must do it (e.g., "login must complete within 2 seconds").</p><div class="key-concept"><p>📋 Always document requirements using the <strong>SMART</strong> framework: Specific, Measurable, Achievable, Relevant, and Time-bound.</p></div><h3>User Stories</h3><p>Modern agile teams write requirements as user stories: "As a [user type], I want to [action] so that [benefit]." This keeps requirements grounded in real human needs.</p><div class="code-block">// User Story Example:<br>As a student,<br>I want to track my quiz scores<br>So that I can monitor my learning progress.</div>` },
    ],
    quiz: [
      { q: 'What does SDLC stand for?', options: ['Software Design Life Cycle','System Development Launch Cycle','Software Development Life Cycle','Structured Design and Launch Cycle'], answer: 2 },
      { q: 'Which SDLC phase comes FIRST?', options: ['Design','Implementation','Planning','Testing'], answer: 2 },
      { q: 'What are Non-Functional Requirements primarily concerned with?', options: ['What a system does','Who uses the system','How well a system performs','When the system is used'], answer: 2 },
      { q: 'In Agile methodology, work is organized into:', options: ['Phases','Modules','Sprints','Stages'], answer: 2 },
      { q: 'A User Story follows which structure?', options: ['When / Then / And','As / I want / So that','Who / What / Why','Input / Process / Output'], answer: 1 },
    ]
  },
  {
    id:'c2', title:'Database Design & SQL Mastery',
    category:'DATA SYSTEMS', icon:'🗃️', color:'linear-gradient(135deg,#0a0a0a,#1a1a2e)',
    difficulty:'intermediate',
    desc:'Learn relational database design, normalization, SQL querying, and modern database architecture patterns.',
    lessons: [
      { id:'l1', title:'Relational Database Fundamentals', duration:'20 min',
        content: `<h3>What is a Relational Database?</h3><p>A relational database organizes data into tables (relations) with rows and columns. Each table represents an entity, and relationships between tables are defined through keys.</p><div class="key-concept"><p>🔑 The <strong>Primary Key</strong> uniquely identifies each record in a table. A <strong>Foreign Key</strong> creates a link between two tables.</p></div><h3>ACID Properties</h3><p>Reliable databases guarantee ACID properties: Atomicity (all or nothing), Consistency (data remains valid), Isolation (transactions don't interfere), Durability (committed data persists).</p><div class="code-block">CREATE TABLE students (<br>  id INTEGER PRIMARY KEY,<br>  name VARCHAR(100) NOT NULL,<br>  email VARCHAR(255) UNIQUE,<br>  enrolled_at TIMESTAMP DEFAULT NOW()<br>);</div>` },
      { id:'l2', title:'SQL Queries: SELECT, JOIN & Aggregate', duration:'25 min',
        content: `<h3>The SELECT Statement</h3><p>SQL's SELECT is the most powerful and frequently used command.</p><div class="code-block">SELECT name, score, grade<br>FROM quiz_results<br>WHERE score >= 70<br>ORDER BY score DESC<br>LIMIT 10;</div><h3>JOIN Operations</h3><p>JOINs combine rows from multiple tables based on related columns. INNER JOIN returns matching rows, LEFT JOIN returns all rows from the left table plus matches.</p><div class="code-block">SELECT u.name, COUNT(q.id) as quizzes_taken<br>FROM users u<br>LEFT JOIN quiz_results q ON u.id = q.user_id<br>GROUP BY u.name<br>HAVING COUNT(q.id) > 0;</div>` },
      { id:'l3', title:'Database Normalization', duration:'18 min',
        content: `<h3>Why Normalize?</h3><p>Database normalization eliminates redundancy, prevents anomalies, and ensures data integrity. A well-normalized database stores each fact exactly once.</p><h3>Normal Forms</h3><p>1NF requires atomic values and unique rows. 2NF eliminates partial dependencies. 3NF removes transitive dependencies.</p><div class="key-concept"><p>🎯 The goal of normalization: every non-key attribute must depend on <strong>the key, the whole key, and nothing but the key.</strong></p></div><div class="code-block">// Before: orders: order_id, customer_name, customer_email<br>// After:<br>customers: id, name, email<br>orders: id, customer_id, product_id</div>` },
    ],
    quiz: [
      { q: 'What does ACID stand for in databases?', options: ['Atomicity, Consistency, Isolation, Durability','Accuracy, Clarity, Integrity, Design','Atomic, Clear, Isolated, Durable','Application, Control, Input, Data'], answer: 0 },
      { q: 'Which JOIN returns ALL rows from the left table?', options: ['INNER JOIN','RIGHT JOIN','LEFT JOIN','CROSS JOIN'], answer: 2 },
      { q: 'What uniquely identifies a record in a table?', options: ['Foreign Key','Index','Primary Key','Unique Constraint'], answer: 2 },
      { q: 'Third Normal Form (3NF) eliminates:', options: ['Duplicate rows','Transitive dependencies','Null values','Many-to-many relationships'], answer: 1 },
      { q: 'Which SQL clause filters grouped results?', options: ['WHERE','FILTER','HAVING','WHEN'], answer: 2 },
    ]
  },
  {
    id:'c3', title:'Object-Oriented Programming Principles',
    category:'PROGRAMMING', icon:'🧩', color:'linear-gradient(135deg,#0d0d0d,#1a0a2e)',
    difficulty:'intermediate',
    desc:'Deep dive into OOP concepts: encapsulation, inheritance, polymorphism, and design patterns used in modern development.',
    lessons: [
      { id:'l1', title:'The Four Pillars of OOP', duration:'22 min',
        content: `<h3>Object-Oriented Thinking</h3><p>OOP models real-world entities as objects with properties (attributes) and behaviors (methods). This paradigm makes code more modular, reusable, and maintainable.</p><h3>Encapsulation</h3><p>Encapsulation bundles data and methods together while hiding internal implementation details.</p><div class="code-block">class BankAccount {<br>  #balance = 0; // private field<br>  deposit(amount) { this.#balance += amount; }<br>  get balance() { return this.#balance; }<br>}</div><h3>Inheritance & Polymorphism</h3><p>Inheritance allows classes to derive from parent classes, reusing and extending functionality. Polymorphism allows objects of different types to be treated uniformly.</p><div class="key-concept"><p>🏛️ The SOLID principles guide excellent OOP design: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.</p></div>` },
      { id:'l2', title:'Design Patterns: Creational & Structural', duration:'28 min',
        content: `<h3>What are Design Patterns?</h3><p>Design patterns are proven, reusable solutions to commonly occurring problems in software design. They're not code templates — they're conceptual blueprints.</p><h3>Creational Patterns</h3><p>The Singleton ensures one instance exists. The Factory delegates instantiation to subclasses. The Builder constructs complex objects step by step.</p><div class="code-block">// Singleton pattern:<br>class Config {<br>  static #instance;<br>  static getInstance() {<br>    if (!Config.#instance) Config.#instance = new Config();<br>    return Config.#instance;<br>  }<br>}</div><h3>Structural Patterns</h3><p>The Adapter converts one interface to another. The Decorator adds behavior dynamically. The Facade provides a simplified interface to complex subsystems.</p>` },
    ],
    quiz: [
      { q: 'Which OOP pillar hides internal implementation details?', options: ['Inheritance','Polymorphism','Encapsulation','Abstraction'], answer: 2 },
      { q: 'The Singleton pattern ensures:', options: ['Multiple instances can exist','Only one instance exists','Objects are created lazily','Classes cannot be extended'], answer: 1 },
      { q: 'SOLID stands for how many principles?', options: ['3','4','5','6'], answer: 2 },
      { q: 'Which pattern provides a simplified interface to complex systems?', options: ['Adapter','Singleton','Observer','Facade'], answer: 3 },
      { q: 'Polymorphism allows:', options: ['Data hiding','Objects of different types to be treated uniformly','A class to have only one instance','Code to be reused through inheritance'], answer: 1 },
    ]
  },
  {
    id:'c4', title:'Web Development: HTML, CSS & JavaScript',
    category:'WEB DEV', icon:'🌐', color:'linear-gradient(135deg,#0a1628,#0d2137)',
    difficulty:'beginner',
    desc:'Build modern, responsive websites from the ground up using semantic HTML5, CSS3, and vanilla JavaScript.',
    lessons: [
      { id:'l1', title:'HTML5 Semantic Structure', duration:'16 min',
        content: `<h3>Beyond Basic Tags</h3><p>HTML5 introduced semantic elements that give meaning to your content structure. Rather than using generic divs, semantic HTML uses elements like &lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, &lt;article&gt;, &lt;section&gt;, and &lt;footer&gt;.</p><div class="key-concept"><p>🔍 Semantic HTML improves <strong>accessibility</strong>, <strong>SEO</strong>, and <strong>code maintainability</strong> simultaneously.</p></div><div class="code-block">&lt;header&gt;<br>  &lt;nav&gt;&lt;ul&gt;&lt;li&gt;...&lt;/li&gt;&lt;/ul&gt;&lt;/nav&gt;<br>&lt;/header&gt;<br>&lt;main&gt;<br>  &lt;article&gt;&lt;h1&gt;Title&lt;/h1&gt;&lt;p&gt;Content&lt;/p&gt;&lt;/article&gt;<br>&lt;/main&gt;<br>&lt;footer&gt;...&lt;/footer&gt;</div>` },
      { id:'l2', title:'CSS: Flexbox & Grid Layouts', duration:'24 min',
        content: `<h3>Modern CSS Layout</h3><p>CSS Flexbox and Grid have revolutionized web layout. Flexbox excels at one-dimensional layouts (rows or columns), while Grid handles two-dimensional layouts.</p><div class="code-block">.nav {<br>  display: flex;<br>  justify-content: space-between;<br>  align-items: center;<br>  gap: 16px;<br>}</div><h3>CSS Grid</h3><p>Grid creates two-dimensional layouts with rows and columns. It's perfect for page layouts, dashboards, and complex component arrangements.</p><div class="code-block">.dashboard {<br>  display: grid;<br>  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));<br>  gap: 20px;<br>}</div>` },
    ],
    quiz: [
      { q: 'Which HTML5 element represents the main navigation?', options: ['<menu>','<nav>','<links>','<navigation>'], answer: 1 },
      { q: 'CSS Flexbox is best suited for:', options: ['Two-dimensional layouts','One-dimensional layouts','Positioning fixed elements','Creating animations'], answer: 1 },
      { q: 'What does "semantic HTML" mean?', options: ['HTML with style attributes','HTML that uses meaningful, descriptive tags','HTML without any JavaScript','Compressed HTML code'], answer: 1 },
      { q: 'CSS Grid\'s "auto-fill" with minmax() creates:', options: ['Fixed columns','Responsive columns that auto-wrap','Rows only','Equal-height elements'], answer: 1 },
      { q: 'Which property aligns flex items along the cross axis?', options: ['justify-content','flex-align','align-items','cross-align'], answer: 2 },
    ]
  },
  {
    id:'c5', title:'Network Security & Cybersecurity Fundamentals',
    category:'SECURITY', icon:'🔐', color:'linear-gradient(135deg,#0a0f0a,#0d2010)',
    difficulty:'intermediate',
    desc:'Understand core security principles, common attack vectors, encryption, and how to build secure systems.',
    lessons: [
      { id:'l1', title:'CIA Triad & Security Fundamentals', duration:'18 min',
        content: `<h3>The CIA Triad</h3><p>The CIA Triad is the cornerstone of information security: Confidentiality (only authorized users access data), Integrity (data isn't tampered with), and Availability (systems are accessible when needed).</p><div class="key-concept"><p>🛡️ Every security decision can be evaluated against the CIA Triad.</p></div><h3>Common Attack Vectors</h3><p>The most prevalent attacks include SQL Injection, Cross-Site Scripting (XSS), Phishing, Man-in-the-Middle attacks, and DDoS attacks.</p><h3>Defense in Depth</h3><p>No single security control is foolproof. Defense in depth layers multiple controls so that if one fails, others remain.</p>` },
      { id:'l2', title:'Cryptography & Encryption', duration:'20 min',
        content: `<h3>Symmetric vs Asymmetric Encryption</h3><p>Symmetric encryption uses one key for both encryption and decryption (fast, used for bulk data — e.g., AES). Asymmetric encryption uses a key pair: a public key to encrypt and a private key to decrypt (e.g., RSA).</p><div class="code-block">// HTTPS uses asymmetric encryption to exchange<br>// a symmetric session key, then uses that key<br>// for the rest of the session (hybrid approach)</div><h3>Hashing</h3><p>Hash functions convert data of any size to a fixed-length digest. They're one-way and deterministic. SHA-256 and bcrypt are common for passwords — never store passwords as plain text.</p><div class="key-concept"><p>🔑 <strong>Salt</strong> your hashes: add a unique random value before hashing to prevent rainbow table attacks.</p></div>` },
    ],
    quiz: [
      { q: 'What does the "I" in CIA Triad stand for?', options: ['Implementation','Intelligence','Integrity','Interoperability'], answer: 2 },
      { q: 'Which attack inserts malicious SQL code into a query?', options: ['XSS','CSRF','SQL Injection','Buffer Overflow'], answer: 2 },
      { q: 'Asymmetric encryption uses:', options: ['One shared key','A key pair (public + private)','A certificate only','A password hash'], answer: 1 },
      { q: 'Why should passwords be "salted" before hashing?', options: ['To improve performance','To prevent rainbow table attacks','To make them longer','To allow password recovery'], answer: 1 },
      { q: 'Defense in Depth means:', options: ['One very strong security control','Encrypting all data','Layering multiple security controls','Using only open-source tools'], answer: 2 },
    ]
  },
  {
    id:'c6', title:'Project Management & Agile Methodologies',
    category:'PROJECT MGT', icon:'📋', color:'linear-gradient(135deg,#120a1e,#1a0d28)',
    difficulty:'beginner',
    desc:'Learn professional project management frameworks including Agile, Scrum, Kanban, and risk management strategies.',
    lessons: [
      { id:'l1', title:'Agile Manifesto & Principles', duration:'15 min',
        content: `<h3>The Agile Manifesto</h3><p>The Agile Manifesto (2001) captures four core values: Individuals and interactions over processes and tools. Working software over comprehensive documentation. Customer collaboration over contract negotiation. Responding to change over following a plan.</p><div class="key-concept"><p>⚡ Agile doesn't mean no documentation — it means valuing <strong>adaptability and collaboration</strong> over rigid adherence to plans.</p></div><h3>Scrum Framework</h3><p>Scrum organizes work into fixed-length Sprints (typically 2 weeks). Daily standups keep teams synchronized. Sprint reviews demonstrate working software. Retrospectives drive continuous improvement.</p><div class="code-block">Scrum Roles:<br>- Product Owner: defines the vision & backlog<br>- Scrum Master: facilitates & removes blockers<br>- Dev Team: builds the product increment</div>` },
      { id:'l2', title:'Risk Management & Mitigation', duration:'17 min',
        content: `<h3>What is Project Risk?</h3><p>Risk is any uncertain event that could affect a project's outcome. Effective project managers identify, assess, and mitigate risks proactively rather than reactively.</p><h3>Risk Matrix</h3><p>Risks are evaluated on two dimensions: likelihood (how probable) and impact (how severe). High likelihood + high impact risks get immediate attention.</p><div class="code-block">Risk Score = Likelihood (1-5) × Impact (1-5)<br><br>Score 1-4:  Monitor<br>Score 5-9:  Mitigate<br>Score 10+:  Immediate action required</div><div class="key-concept"><p>🎲 Always have a <strong>risk register</strong>: a living document tracking all identified risks, their scores, and mitigation strategies.</p></div>` },
    ],
    quiz: [
      { q: 'The Agile Manifesto was written in:', options: ['1995','2001','2005','2010'], answer: 1 },
      { q: 'In Scrum, who defines and prioritizes the product backlog?', options: ['Scrum Master','Development Team','Product Owner','Stakeholders'], answer: 2 },
      { q: 'A typical Scrum Sprint lasts:', options: ['1 day','1 month','2-4 weeks','3 months'], answer: 2 },
      { q: 'Risk Score is calculated as:', options: ['Likelihood + Impact','Likelihood × Impact','Impact / Likelihood','Impact - Likelihood'], answer: 1 },
      { q: 'What is a "Risk Register"?', options: ['A bug tracking system','A living document tracking all project risks','A list of team members','A project timeline'], answer: 1 },
    ]
  },
  {
    id:'c7', title:'Data Structures & Algorithms',
    category:'CS FUNDAMENTALS', icon:'⚡', color:'linear-gradient(135deg,#0a0510,#110a1e)',
    difficulty:'advanced',
    desc:'Master essential data structures (arrays, trees, graphs, hash maps) and algorithmic problem-solving strategies.',
    lessons: [
      { id:'l1', title:'Big-O Notation & Complexity Analysis', duration:'22 min',
        content: `<h3>Why Complexity Matters</h3><p>Algorithm efficiency is measured in time complexity (how runtime scales with input size) and space complexity (how memory usage scales). Big-O notation describes the worst-case growth rate.</p><div class="code-block">O(1)       - Constant: array index access<br>O(log n)   - Logarithmic: binary search<br>O(n)       - Linear: array traversal<br>O(n log n) - Linearithmic: merge sort<br>O(n²)      - Quadratic: nested loops<br>O(2ⁿ)      - Exponential: recursive subsets</div><div class="key-concept"><p>📊 Always optimize your hottest code paths first. Premature optimization is the root of all evil — but knowing Big-O helps you make <strong>informed</strong> architectural decisions.</p></div>` },
      { id:'l2', title:'Trees, Graphs & Traversal Algorithms', duration:'30 min',
        content: `<h3>Binary Trees</h3><p>A binary tree is a hierarchical structure where each node has at most two children. Binary Search Trees (BSTs) maintain sorted order: left child < parent < right child, enabling O(log n) search.</p><div class="code-block">// BST Node structure:<br>class Node {<br>  constructor(val) {<br>    this.val = val;<br>    this.left = null;<br>    this.right = null;<br>  }<br>}</div><h3>Graph Traversal</h3><p>BFS explores level by level using a queue — ideal for shortest path. DFS explores as deep as possible using a stack — ideal for cycle detection and topological sorting.</p><div class="key-concept"><p>🌐 Almost every real-world system can be modeled as a graph: social networks, road maps, dependency trees, recommendation engines.</p></div>` },
    ],
    quiz: [
      { q: 'What is the time complexity of binary search?', options: ['O(n)','O(n²)','O(log n)','O(1)'], answer: 2 },
      { q: 'Which data structure does BFS (Breadth-First Search) use?', options: ['Stack','Queue','Heap','Array'], answer: 1 },
      { q: 'In a Binary Search Tree, where are smaller values stored?', options: ['Right subtree','Root','Left subtree','Any subtree'], answer: 2 },
      { q: 'O(n²) complexity typically results from:', options: ['Binary search','Single array traversal','Nested loops','Hash map lookups'], answer: 2 },
      { q: 'DFS is ideal for:', options: ['Shortest path finding','Level-order traversal','Cycle detection','Range queries'], answer: 2 },
    ]
  },
  {
    id:'c8', title:'Cloud Computing & DevOps Practices',
    category:'CLOUD & OPS', icon:'☁️', color:'linear-gradient(135deg,#060d1a,#0a1628)',
    difficulty:'advanced',
    desc:'Understand cloud infrastructure, containerization with Docker, CI/CD pipelines, and modern DevOps culture.',
    lessons: [
      { id:'l1', title:'Cloud Computing Models (IaaS, PaaS, SaaS)', duration:'18 min',
        content: `<h3>The Cloud Service Models</h3><p>Cloud computing delivers computing resources over the internet. IaaS provides raw compute, storage, and networking. PaaS adds the runtime and middleware. SaaS delivers complete applications.</p><div class="code-block">You manage:         IaaS    PaaS    SaaS<br>- Applications       ✓       ✓       ✗<br>- Runtime            ✓       ✗       ✗<br>- OS                 ✓       ✗       ✗<br>- Infrastructure     ✗       ✗       ✗</div><div class="key-concept"><p>☁️ The shared responsibility model defines security boundaries. In IaaS, you secure the OS and up. In SaaS, the provider handles almost everything.</p></div>` },
      { id:'l2', title:'Docker, Containers & CI/CD', duration:'25 min',
        content: `<h3>Why Containers?</h3><p>Containers package code with all its dependencies, ensuring consistent behavior across development, staging, and production. "Works on my machine" becomes "works everywhere."</p><div class="code-block"># Dockerfile example:<br>FROM node:18-alpine<br>WORKDIR /app<br>COPY package*.json ./<br>RUN npm ci --production<br>COPY . .<br>EXPOSE 3000<br>CMD ["node", "server.js"]</div><h3>CI/CD Pipelines</h3><p>Continuous Integration automatically builds and tests code on every commit. Continuous Deployment automatically releases passing builds to production.</p><div class="key-concept"><p>🚀 Goal: deploy small changes frequently rather than large changes rarely. Smaller changes are easier to test, debug, and roll back.</p></div>` },
    ],
    quiz: [
      { q: 'In PaaS, who manages the operating system?', options: ['The customer','The cloud provider','Shared responsibility','A third party'], answer: 1 },
      { q: 'What problem do containers primarily solve?', options: ['Slow internet speeds','Inconsistent environments across machines','Database performance','Code compilation errors'], answer: 1 },
      { q: 'CI stands for:', options: ['Cloud Infrastructure','Continuous Integration','Code Inspection','Container Image'], answer: 1 },
      { q: 'Which cloud model provides raw compute and storage?', options: ['SaaS','PaaS','IaaS','FaaS'], answer: 2 },
      { q: 'CI/CD best practice recommends:', options: ['Large, infrequent releases','Small, frequent releases','Manual deployments only','Testing only in production'], answer: 1 },
    ]
  },
]
