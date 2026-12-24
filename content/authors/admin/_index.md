---
# Display name
title: ArshiA Akhavan

# Full name (for SEO)
first_name: Arshia
last_name: Akhavan

# Which rows of avatar.jpg the profile photo keeps, in pixels from the top
# (the head with a little room above the hair, cut at the waist).
avatar_crop:
  top: 150
  bottom: 1100

# Is this the primary user of the site?
superuser: true

# Role/position/tagline
role: M.S. Student in Computer Science

# Organizations/Affiliations to show in About widget
organizations:
  - name: San Diego State University
    url:  "https://sdsu.edu"

# Short bio (displayed in user profile at end of posts)
bio: M.S. student at SDSU building toward languages and verification tools that make concurrency and distributed-systems bugs unrepresentable.

# Interests to show in About widget
interests:
    - Programming Languages
    - Formal Verification
    - Compilers
    - Concurrent and Distributed Systems
    - Type Systems
    - E-graphs and Equality Saturation
    - Systems Programming (Rust)

# Education to show in About widget
education:
  courses:
    - course: M.S. in Computer Science
      institution: San Diego State University
      year: Fall 2025 - present
    - course: B.Sc. in Computer Engineering
      institution: Sharif University of Technology
      year: Fall 2018 - July 2024

# Small status badge shown under your name in the profile column (leave empty to hide).
status: Applying to PhD programs · Fall 2027

# Resumé buttons in the profile column. Paths are relative to `static/`.
cv:
  - name: Academic resumé
    url: uploads/ArshiA-academic-CV.pdf
  - name: Industrial resumé
    url: uploads/ArshiA-industrial-CV.pdf

# Social/Academic Networking, shown in the profile column.
# `icon` is a file name in `assets/icons/` (without .svg); `name` is the label.
social:
  - icon: envelope
    name: Email
    link: 'mailto:aakhavan3824@sdsu.edu'
  - icon: google-scholar
    name: Scholar
    link: https://scholar.google.com/citations?hl=en&user=s8YrbIQAAAAJ
  - icon: github
    name: GitHub
    link: https://github.com/ArshiAAkhavan
  - icon: linkedin-in
    name: LinkedIn
    link: https://www.linkedin.com/in/arshia-akhavan/
  - icon: telegram
    name: Telegram
    link: 'https://t.me/letmemakenewone'

email: ''

# Highlight the author in author lists? (true/false)
highlight_name: true

# With researchers at UIUC I work on [Cupola](https://github.com/cupola-org/cupola), which measures how far AI agents can be trusted to reproduce published systems results. Earlier, at Bowling Green State University, I built [LinkAnchor](https://github.com/ISE-Research/LinkAnchor) (FSE '26), an LLM agent for issue-to-commit link recovery.
---

I am an M.S. student in Computer Science at San Diego State University, where I work as a research assistant with [Bryan Donyanavard](https://bryandony.github.io/). **I am applying to PhD programs for Fall 2027.**

I am interested in programming languages and verification for concurrent and distributed systems. AI coding agents now produce code faster and in greater volume than humans can review, so compilers and verifiers have to become the reviewers. I want to build languages, type systems, compilers, and verification tools that make entire classes of bugs in these systems, such as memory-ordering and consistency bugs, unrepresentable. I want correctness to follow from construction rather than testing, and every rejected program should tell exactly what went wrong.

I came to this from building systems. I spent five years in industry before graduate school. At Tapsell I ran Kubernetes and Cassandra infrastructure and migrated over 30 TB of data with zero downtime. At Digikala, the largest e-commerce company in the Middle East, I built its data platform and a parallel query engine on Apache Spark. At Sotoon, a cloud provider, I built and operated its managed Kubernetes engine across 90+ clusters. I maintain [shmem-bind](https://github.com/ArshiAAkhavan/shmem-bind), a Rust library whose types guarantee that shared memory is cleaned up, and [Yggdrasil](https://github.com/brdsdsu/Yggdrasil) (more on it below), and [Ark](https://github.com/ArshiAAkhavan/Ark), a VPN that hides its traffic by swapping between TCP and UDP.

At SDSU I built [Yggdrasil](https://github.com/brdsdsu/Yggdrasil), a 3D scene graph library for robots that answers queries up to 121× faster than a published baseline. I am now extending it to multiple agents whose views of the world conflict, which is at heart a consistency problem.


