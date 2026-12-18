# Smart Factory & Production Engineering Portfolio

**Surasane Thongsan** — Production & Smart Factory Systems Engineer  
Bridging Automotive Stamping/Assembly Engineering (10+ years) with Full-Stack Smart Factory Systems (Rust, TypeScript, PostgreSQL, PLC/HMI, Real-Time OEE).

> **พอร์ตโฟลิโอวิศวกรรมการผลิตและระบบโรงงานอัจฉริยะ (Smart Factory)**  
> ผสานประสบการณ์วิศวกรรมปั๊มขึ้นรูปและประกอบชิ้นส่วนยานยนต์มากกว่า 10 ปี เข้ากับการพัฒนาระบบ Smart Factory ครบวงจร ทั้งระบบ OEE แบบเรียลไทม์, ฐานข้อมูลกลาง 4M และมาตรฐาน UI สำหรับโรงงาน

🔗 **Live Demo / ชมตัวอย่างใช้งานจริง (Cloudflare Workers):** [https://surasane-portfolio.smart-factory-portfolio.workers.dev](https://surasane-portfolio.smart-factory-portfolio.workers.dev)

---

## Interactive Live Demos / เดโมโต้ตอบได้จริง

All demos run directly in the browser with zero build step (vanilla ES6 + 3-layer CSS design tokens) and support **Light / Dark / Factory HMI** themes plus **EN / TH** language switching.

| # | Demo | English Overview | ภาพรวมภาษาไทย |
|---|------|------------------|---------------|
| 1 | **Smart OEE & Factory HMI Simulator** | Live simulation of `LINE-A (800T Tandem Press)` running `MODEL #08`. Toggle machine states (`RUN`, `SETUP`, `BREAKDOWN`, `NO PLAN`), log NG parts, reset shift, and watch Availability, Performance, Quality, OEE (A×P×Q), SPH, Cycle Time, and downtime timeline update every second. | จำลองหน้าจอ Factory HMI และคำนวณ OEE แบบเรียลไทม์ของสายการผลิตตัวอย่าง สามารถกดเปลี่ยนสถานะเครื่องจักร บันทึกชิ้นงาน NG และดูค่า A / P / Q / OEE พร้อมไทม์ไลน์เหตุการณ์อัปเดตทุกวินาที |
| 2 | **4M Master Data & Org Tree** | Interactive 3-level organizational tree (`Plant → Division → Section`) linked to a searchable employee table, filterable 4M Machines/Dies/Jigs registry, and Consumable Stock monitor with live `+/-` quantity adjustments and auto-calculated status badges (`Short`, `Risk`, `Normal`, `Over`). | แสดงผังองค์กร 3 ระดับที่คลิกกรองรายชื่อพนักงานได้, ทะเบียนเครื่องจักร/แม่พิมพ์/จิ๊ก (4M), และระบบติดตามสต็อกวัสดุสิ้นเปลืองพร้อมปุ่มปรับจำนวนและป้ายสถานะอัตโนมัติ |
| 3 | **UI Design System Playground** | Live showcase of the 3-layer token system: instant `Light / Dark / Factory HMI` theme switching, `Comfort / Compact` density toggle, 9-state zero-shift buttons, status badges, `35rem` standard modal dialog (`Esc` & backdrop close), and stacked toast notifications. | สนามทดลองระบบออกแบบ UI มาตรฐาน 3 ระดับ สลับธีม Light/Dark/HMI และความหนาแน่นได้ทันที พร้อมตัวอย่างปุ่ม 9 สถานะ, หน้าต่าง Modal มาตรฐาน 35rem และ Toast แจ้งเตือน |

---

## Smart Factory 4M + OEE Architecture / สถาปัตยกรรมระบบ

```mermaid
flowchart LR
    subgraph ShopFloor["Shop Floor & PLC / Edge"]
        PLC["PLC & Press Sensors"]
        HMI["Factory HMI Terminal"]
        PLC --> HMI
    end

    subgraph CorePlatform["Smart Factory Core Platform"]
        API["Backend API & Business Rules"]
        OEE["Real-Time OEE Engine (A x P x Q)"]
        M4["4M Master Data (Man / Machine / Material / Method)"]
        INV["Consumable & Spare Stock Control"]
        API --- OEE
        API --- M4
        API --- INV
    end

    subgraph DataLayer["Data & Analytics"]
        DB[("PostgreSQL Database")]
        RPT["Executive & Shift Dashboards"]
    end

    HMI -->|"Cycle / State / NG Events"| API
    OEE --> DB
    M4 --> DB
    INV --> DB
    DB --> RPT
```

---

## Repository Structure / โครงสร้างโปรเจกต์

```text
portfolio/
├── index.html              # Main bilingual portfolio shell & tab layout
├── assets/
│   ├── style.css           # 3-layer CSS design tokens (Light / Dark / HMI) & responsive styles
│   ├── app.js              # Navigation, EN/TH i18n, theme/density switcher, demo mounting
│   ├── demo-oee.js         # Smart OEE & Factory HMI live simulator
│   └── demo-master.js      # 4M Master Data, Org Tree & UI Design System playground
├── README.md
└── .gitignore
```

---

## Quick Local Preview / วิธีรันดูตัวอย่างบนเครื่อง

No build tools or dependencies required. From the repository root, run:

```bash
python -m http.server 8088
```

Then open [http://localhost:8088](http://localhost:8088) in your browser.

> สำหรับการดูตัวอย่างในเครื่อง ไม่ต้องติดตั้งแพ็กเกจเพิ่มเติม เพียงรันคำสั่ง `python -m http.server 8088` แล้วเปิดเบราว์เซอร์ไปที่ `http://localhost:8088`

---

## Privacy & Synthetic Data Notice / หมายเหตุด้านความเป็นส่วนตัวและข้อมูลจำลอง

- **100% Synthetic Data:** All plant names, production lines, model codes, employee names/IDs, cost center codes, machine/die IDs, and performance metrics in this repository are completely fictional and created solely for public portfolio demonstration.
- **No Confidential Information:** Zero proprietary company data, real employee records, customer details, or production secrets are included.

> ข้อมูลทั้งหมดในโปรเจกต์นี้ (ชื่อโรงงาน, สายการผลิต, รหัสชิ้นงาน, รายชื่อและรหัสพนักงาน, รหัสศูนย์ต้นทุน, และตัวเลข OEE/สต็อก) เป็นข้อมูลจำลอง 100% เพื่อใช้สาธิตความสามารถทางวิศวกรรมและซอฟต์แวร์เท่านั้น ไม่มีการเปิดเผยข้อมูลความลับขององค์กรหรือข้อมูลส่วนบุคคลใดๆ

---

## Contact / ติดต่อ

- **GitHub:** [https://github.com/surasane-tho](https://github.com/surasane-tho)
- **Email:** surasane.green@gmail.com
