<div align="center">

# Baseem Missaghi

**Senior Software & Platform Engineer**

I build the platforms research runs on, from Kubernetes and Azure infrastructure to Node and React apps in production.<br>
I've been a software engineer since 2017 and writing code for the web since 2002.

[**baseem.dev**](https://baseem.dev) · [**Resume (PDF)**](https://baseem.dev/Baseem_Missaghi_Resume.pdf) · [**Cyclebyte**](https://cyclebyte.dev) · [**LinkedIn**](https://linkedin.com/in/bmissaghi) · [**Email**](mailto:baseem@gmail.com)

![Open to work](https://img.shields.io/badge/status-open_to_work-16a34a?style=flat-square)
![Remote](https://img.shields.io/badge/remote-overlaps_US_hours-2f5bff?style=flat-square)
![US citizen](https://img.shields.io/badge/US_citizen-no_sponsorship_needed-0f1115?style=flat-square)

<a href="https://baseem.dev"><img src=".github/assets/hero.jpg" alt="baseem.dev home page" width="100%"></a>

</div>

---

## Quick facts

| | |
|---|---|
| **Looking for** | Senior software, platform or DevOps engineering roles. Remote, full-time or contract. |
| **Based in** | Cebu, Philippines (GMT+8), and a US citizen. Overlaps with US working hours. |
| **Experience** | UH Applied Research Lab · Maui High Performance Computing Center · Microsoft · Cyclebyte (founder) |
| **Core stack** | Node.js · React · React Native · PostgreSQL · Bash · Azure · Kubernetes · Docker · Ansible |

## Highlights

- 🔭 **Made a world-class telescope remote-operable.** I combined the UKIRT telescope's legacy C/C++, Java, Perl and PHP tools into Docker Swarm microservices, with bash automation. [Case study →](https://baseem.dev/project.html)
- ☸️ **Moved an HPC portal to Kubernetes.** I led DevSecOps modernisation onto multi-tenant Kubernetes and set the team's Ansible and CI/CD standards.
- ⚡ **Automated the slow parts.** Azure automation freed up 15% of a dev team's monthly work, and one-click VM templates cut sandbox setup time by 50%.
- 🦠 **Built COVID-19 forecasting tools** with Hawaiʻi's pandemic modeling group, [covered in UH News](https://tinyurl.com/forecastapp).
- 🚢 **Ship radio → augmented reality.** I built an AR app that shows nearby vessels from AIS broadcasts (patent application filed). It now lives on as [Spectavi](https://spectavi.cyclebyte.dev).
- 📄 **Published in IEEE**: *Reconfigurable Packages for Low Cost Sensor Prototyping* (2020).
- 🧑‍🏫 **Teacher and mentor.** Taught full-stack development at DevLeague and React at NuCamp, and mentored interns for five summers.

## Live projects

I designed, built and run these under [Cyclebyte](https://cyclebyte.dev), my software studio:

| Project | What it is | |
|---|---|---|
| [**Nouri**](https://nouri.cyclebyte.dev) | Food journal for iPhone. Every meal becomes a shape. | iOS · open source |
| [**Matchroom**](https://matchroom.cyclebyte.dev) | Offline backgammon with 100 AI opponents. | [App Store](https://apps.apple.com/us/app/backgammon-ai-road-to-mastery/id6840949604) · web |
| [**Workshop**](https://workshop.cyclebyte.dev) | Chain-reaction puzzle game. | web · open source |
| [**Conspectus**](https://conspectus.cyclebyte.dev) | On-demand IoT research environments with live telemetry. | [App Store](https://apps.apple.com/us/app/conspectus-by-cyclebyte/id6843213993) · cloud |
| [**Spectavi**](https://spectavi.cyclebyte.dev) | Decodes marine AIS radio on a Raspberry Pi and projects vessels into AR. | hardware · AR |
| [**Design Lab**](https://design-lab.cyclebyte.dev) | A collection of working website designs. | web |
| [**Elevé**](https://eleve.cyclebyte.dev) | Tailors an ATS-friendly resume to a job description, on your device. | web · iOS (TestFlight) |

<a href="https://baseem.dev/#live"><img src=".github/assets/projects.jpg" alt="Live projects on baseem.dev" width="100%"></a>

## About this repo

This repo is the source of [baseem.dev](https://baseem.dev): plain HTML, CSS and JavaScript with no framework and no build step.

```
site/              the whole website, deployed as-is
  index.html       home: hero, live projects, career work, experience
  resume.html      interactive resume
  uses.html        the nerd spot: tools, snippets, publications
  project.html     case study: UKIRT remote operations
  Baseem_Missaghi_Resume.pdf
resume/            resume source (HTML) and the script that renders the PDF
.github/workflows  GitHub Pages deploy on every push to main
```

Run it locally:

```bash
npx serve site
```

Rebuild the resume PDF after editing `resume/resume.html`:

```bash
node resume/build.js
```

---

<div align="center">

**Hiring?** [baseem@gmail.com](mailto:baseem@gmail.com) · [baseem.dev](https://baseem.dev) · [LinkedIn](https://linkedin.com/in/bmissaghi)

</div>
