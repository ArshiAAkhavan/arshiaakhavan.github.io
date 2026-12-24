---
title: "Look Before You Type: Repository-Level Python Type Inference with an LLM Agent"
authors:
- Alireza Hoseinpour
- admin
- Austin Mordahl
date: "2027-04-25T00:00:00Z"
doi: ''

# Schedule page publish date (NOT publication's date).
publishDate: "2026-12-16T00:00:00Z"

# Publication type.
# Legend: 0 = Uncategorized; 1 = Conference paper; 2 = Journal article;
# 3 = Preprint / Working Paper; 4 = Report; 5 = Book; 6 = Book section;
# 7 = Thesis; 8 = Patent
publication_types: ["1"]

# Publication name and optional abbreviated publication name.
publication: "The 4th International Workshop on Large Language Models for Code (LLM4Code 2027, co-located with ICSE 2027, Dublin, Ireland)"
publication_short: "LLM4Code @ ICSE '27"

abstract: "Type annotations let a type checker find type errors in a Python program before it runs, yet developers rarely write them in practice, so such errors may surface only at runtime. Automated type inference adds the missing annotations, and two recent systems, PyTIR and SALT, do so for a whole repository with a large language model (LLM) by passing the types inferred in one answer to the next. The answers thus depend on one another: they must be produced in order, with a type check or a static analysis between them, and a wrong type can reach the answers inferred from it. Yet the passed types are themselves inferred from code that exists before typing. Our hypothesis is that a model which inspects this code itself needs no earlier answer, so that every function, class and module can be typed independently and at the same time. We test this hypothesis with APTI, an LLM agent that types each function, class and module individually, in separate conversations with the model. APTI gives the model three generic tools that list the files, search the code and read lines from a file, and has no other component. On PyTIR’s twelve repositories, with the same three LLMs for every system, APTI types a repository in 1.3 minutes on average, against 86 minutes for PyTIR and 54 minutes for SALT. Its LLM calls cost 79% less than PyTIR’s and 61% less than SALT’s. APTI is more accurate than PyTIR with every LLM (88.2% against 85.0% of all slots on average) and as accurate as SALT on function parameters and return values, the only slots that SALT types (88.7% against 88.5%). A model that inspects the code itself thus needs no dependency order, no static analysis and no type checker to match or exceed the systems built on them."


# Summary. An optional shortened abstract.


tags:
- software engineering
- AI4SE
- Agentic-AI
- Type Inference
- Python

featured: false

# links:
# - name: ""
#   url: ""
url_pdf: ''
url_code: ''
url_dataset: ''
url_poster: ''
url_project: ''
url_slides: ''
url_source: ''
url_video: ''

# Featured image
# To use, add an image named `featured.jpg/png` to your page's folder.


# Associated Projects (optional).
#   Associate this publication with one or more of your projects.
#   Simply enter your project's folder or file name without extension.
#   E.g. `internal-project` references `content/project/internal-project/index.md`.
#   Otherwise, set `projects: []`.
projects: []

# Slides (optional).
#   Associate this publication with Markdown slides.
#   Simply enter your slide deck's filename without extension.
#   E.g. `slides: "example"` references `content/slides/example/index.md`.
#   Otherwise, set `slides: ""`.
---

