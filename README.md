<div align="center">

# Baseem Missaghi

**Senior Software & Systems Engineer**

Curiosity is my constant. Technology is my medium.<br>
I build software that connects people, data and the physical world: real-time maps, IoT telemetry, drones, AR, cloud platforms and full-stack apps. 10+ years building web and mobile software.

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
| **Looking for** | Software and systems engineering roles, including platform and DevOps, at any level. Remote, full-time or contract. |
| **Based in** | Cebu, Philippines (GMT+8), and a US citizen. Overlaps with US working hours. |
| **Experience** | UH Applied Research Lab · Maui High Performance Computing Center · Microsoft · Cyclebyte (founder) |
| **Core stack** | Node.js · React · React Native · PostgreSQL · Bash · Azure · Kubernetes · Docker · Ansible |

## Highlights

- 🔭 **Modernizing a world-class telescope's operations.** I wrote Bash automation and back-end tools for the UKIRT infrared telescope, moving legacy C/C++, Java, Perl and PHP applications toward one system. The project earned multiple rounds of funding. [Case study →](https://baseem.dev/project.html)
- ☸️ **Built a Kubernetes proof of concept for an HPC center.** I led about eight months of Kubernetes research and built a working proof of concept, running the center's main tools on Kubernetes in a development environment.
- ⚡ **Automated the slow parts.** I automated recurring Azure workflows for the development team, and one-click VM templates cut sandbox setup time from about half a day to about an hour.
- 🦠 **Built COVID-19 forecasting tools** with Hawaiʻi's pandemic modeling group, [covered in UH News](https://tinyurl.com/forecastapp).
- 🚢 **Ship radio → augmented reality.** I built an AR app that shows nearby vessels from AIS broadcasts (patent application filed). It now lives on as [Spectavi](https://spectavi.cyclebyte.dev).
- 🛰️ **Real-time systems in the field.** About 20 common operating pictures, wearable telemetry over LoRa, BLE and MQTT, and four drones flown at once after learning the Parrot SDK in a month.
- 📄 **Published in IEEE**: *Reconfigurable Packages for Low Cost Sensor Prototyping* (2020).
- 🧑‍🏫 **Teacher and mentor.** Taught full-stack development at DevLeague and React at NuCamp, and mentored interns for five summers.

## Live projects

I designed, built and run these under [Cyclebyte](https://cyclebyte.dev), my software studio:

| Project | What it is | |
|---|---|---|
| [**Nouri**](https://nouri.cyclebyte.dev) | Food journal for iPhone. Every meal becomes a shape. | [App Store](https://apps.apple.com/us/app/nouri-by-cyclebyte/id6846930363) · open source |
| [**Matchroom**](https://matchroom.cyclebyte.dev) | Offline backgammon with 100 AI opponents. | [App Store](https://apps.apple.com/us/app/backgammon-ai-road-to-mastery/id6840949604) · web |
| [**Workshop**](https://workshop.cyclebyte.dev) | Chain-reaction puzzle game. | web · open source |
| [**Conspectus**](https://conspectus.cyclebyte.dev) | On-demand IoT research environments with live telemetry. | [App Store](https://apps.apple.com/us/app/conspectus-by-cyclebyte/id6843213993) · cloud |
| [**Spectavi**](https://spectavi.cyclebyte.dev) | Decodes marine AIS radio on a Raspberry Pi and projects vessels into AR. | hardware · AR |
| [**Borderless**](https://borderless.cyclebyte.dev) | Worldwide hiring tracker. Reads more than 700 company job boards every hour and shows which companies that hire worldwide are hiring now. Optional Claude API feature checks where each job can be done and scores fit. | web · Node.js · PostgreSQL · Claude API · open source |

<a href="https://baseem.dev/#side"><img src=".github/assets/projects.jpg" alt="Live projects on baseem.dev" width="100%"></a>

## About this repo

This repo is the source of [baseem.dev](https://baseem.dev): plain HTML, CSS and JavaScript with no framework and no build step.

```
site/              the whole website, deployed as-is
  index.html       home: hero, live projects, career work, experience
  resume.html      interactive resume
  project.html     case study: modernizing UKIRT operations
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
