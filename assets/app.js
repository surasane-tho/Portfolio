/* ==========================================================================
   Smart Factory Portfolio — Main Application Controller (app.js)
   Handles: Theme switching (Light/Dark/HMI), Density (Comfort/Compact),
            EN/TH i18n, Demo tabs & mounts, Visuals render hook,
            Scroll-reveal animations, Sticky navbar elevation, Mobile drawer,
            and Active section ScrollSpy.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_THEME = 'sf_portfolio_theme';
  const STORAGE_DENSITY = 'sf_portfolio_density';
  const STORAGE_LANG = 'sf_portfolio_lang';

  const I18N = {
    en: {
      'brand.role': 'Smart Factory & Production Engineer',
      'nav.overview': 'Overview',
      'nav.demos': 'Live Demos',
      'nav.aiDelivery': 'AI Delivery',
      'nav.cases': 'Case Studies',
      'nav.career': 'Career',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'theme.hmi': 'HMI',
      'density.comfort': 'Comfort',
      'density.compact': 'Compact',

      'hero.kicker': 'Smart Factory & Production Engineering',
      'hero.title1': 'Shop-Floor Engineering meets',
      'hero.title2': 'Full-Stack Smart Factory Systems',
      'hero.lead': '10 years in Tier-1 automotive stamping & assembly engineering paired with modern software architecture—shipping real-time OEE telemetry, 4M master platforms, and 100vh Factory HMI screens in Rust, TypeScript & PostgreSQL.',
      'hero.ctaDemos': 'Try Live Demos',
      'hero.ctaGithub': 'GitHub Profile',
      'hero.stat1': '10 Years Manufacturing',
      'hero.stat2': 'Rust + Full-Stack',
      'hero.stat3': '4M & OEE Systems',

      'profile.badge': 'Tier-1 Automotive · OT + IT',
      'profile.role': 'Smart Factory & Production Systems Engineer',

      'demos.kicker': 'Interactive Showcase',
      'demos.title': 'Live Smart Factory Demos',
      'demos.sub': 'Explore working browser simulations powered by 100% synthetic Demo Plant data. Switch modules below or toggle Light, Dark, and Factory HMI modes in real time.',
      'demos.badge': '100% Synthetic Demo Data',
      'demos.tab1': 'Smart OEE & Factory HMI',
      'demos.tab2': '4M Master & Org Chart',
      'demos.tab3': 'UI Design System',

      'ai.kicker': 'Methodology · How Projects Are Delivered',
      'ai.title': 'AI-Assisted Engineering & Project Delivery',
      'ai.sub': 'Acting as System Architect & Project Owner inside VS Code, I direct multiple AI coding agents under written UI/Architecture standards and automated quality gates—turning shop-floor problems into tested software shipped in small, reviewable releases.',
      'ai.badge': 'Architect-Led · Standards-First',
      'ai.visualLabel': 'AI ORCHESTRATION & DELIVERY BLUEPRINT',
      'ai.visualBadge': 'VS CODE · MULTI-AI · QUALITY GATES',
      'ai.c1.tag': 'Background & Why',
      'ai.c1.title': '01 · Background & Why',
      'ai.c1.desc': 'Shop-floor operations were slowed by disconnected Excel sheets and paper logs, while external vendor software carried long lead times and rigid change requests. Leading in-house digital delivery as a Production Engineer bridges real factory constraints directly into code.',
      'ai.c2.tag': 'Standards First',
      'ai.c2.title': '02 · Governance & Multi-AI Workflow',
      'ai.c2.desc': 'Every repository starts with non-negotiable guardrails: UI_STANDARD (3-layer zero-hex tokens), ARCHITECTURE_STANDARD (server-first rules, clean module boundaries), and a HANDOFF.md file-locking & 🔴 Blocker protocol so multiple AI agents collaborate in parallel without colliding.',
      'ai.c3.tag': 'Plugins & CI Gates',
      'ai.c3.title': '03 · VS Code + Plugins & Quality Gates',
      'ai.c3.desc': 'Connected VS Code plugins automate real engineering pipelines—Google Drive PDF-to-DB ingestion, GitHub PR/CI, PostgreSQL schema migrations, and Cloudflare Workers—enforced by automated check-arch, Stylelint, Unit/API, and Playwright E2E gates before every push.',
      'ai.c4.tag': 'Gates in Practice',
      'ai.c4.title': '04 · Quality Gates That Catch Real Bugs',
      'ai.c4.desc': 'Every release passes the same gates: an architecture check (file-size limits, module boundaries, a CSS-drift ceiling against the shared design system), Stylelint, API tests on a real PostgreSQL, and Playwright E2E run 4× in a row. Recent catches before any user saw them: a UI crash when closing a form mid-edit, and a missing navigation tab on a new page.',
      'ai.stackLabel': 'Core Delivery Toolchain',

      'cases.kicker': 'Anonymized Engineering Impact',
      'cases.title': 'Engineering Case Studies',
      'cases.sub': 'Representative shop-floor digital transformation systems generalized from high-volume Tier-1 automotive manufacturing environments.',
      'cases.problem': 'Problem',
      'cases.arch': 'Architecture',
      'cases.impact': 'Impact',
      'cases.c0.tag': 'Shopfloor Platform',
      'cases.status.prod': 'Production · Daily Use',
      'cases.c0.title': 'Shopfloor Management Platform — From Paper to Daily Digital Operations',
      'cases.c0.problem': 'Daily production reports, downtime, 4M change approvals, attendance & PPE checks, skill matrix, layered process audits and QA inspections ran on paper and per-line Excel—late, inconsistent, and hard to trace during customer / IATF 16949 audits.',
      'cases.c0.arch': 'React 19 + Vite web app on Supabase: PostgreSQL with Row-Level Security, Auth, Realtime and 32 Edge Functions; Telegram alerts for approvals; versioned SQL migrations; screens that work on low-spec shop-floor TVs and phones.',
      'cases.c0.decision': 'One OEE formula computed in the database and frozen at shift close, so production, planning and management read the same number—and access rules enforced in the database (RLS), not only in the UI.',
      'cases.c0.impact': 'In daily use since mid-2026: 100+ active users in the last 30 days, production logs entered on 27 of the last 30 days (~4,700 records / month). Every release is gated by 5,000+ automated test cases and 15 UI sweeps (crash, mobile, print, layout).',
      'cases.c0.m1': 'active users · 30 days',
      'cases.c0.m2': 'days with production logs',
      'cases.c0.m3': 'schema migrations',
      'cases.c0.m4': 'automated test cases',
      'cases.c3.decision': 'Stock status (Short / Risk / Normal / Over) is computed once on the server from Min/Max thresholds, so every screen and report gives the same answer.',
      'cases.c2.decision': 'Clean real data on a local copy first, then push only the changed rows—conflict-checked against production, in one transaction, with an audit record per change—instead of editing production by hand.',
      'cases.c4.decision': 'Wi-Fi MQTT gateway instead of new LAN cabling—the MDB\'s height and distance made cabling the main cost, and publish/subscribe keeps the dashboard decoupled from the meter.',
      'cases.c1.decision': 'Read PLC data over SLMP as a read-only layer—no change to the line\'s safety logic, so monitoring can be added or removed without re-validating the machine.',
      'cases.status.proto': 'In Development',
      'cases.status.pilot': 'Pilot · Live Data',
      'cases.status.lab': 'Training Lab',
      'cases.decision': 'Key Decision',
      'cases.viewBlueprint': 'View Architecture & Hardware',

      'cases.c1.tag': 'IIoT · Real-Time OEE',
      'cases.c1.title': 'Assembly Line OEE — Real-Time IIoT',
      'cases.c1.problem': 'Manual shift sheets on a Tier-1 Automotive Plant assembly line hid micro-stoppages, cycle-time drift, and downtime causes until end-of-shift reviews.',
      'cases.c1.arch': 'Applied from 15-day IIoT training: Assembly Line PLC → Mitsubishi FX5U over Industrial LAN → Node-RED (SLMP) ↔ MySQL → Dashboard 2.0 (http://10.x.x.x:1880/dashboard).',
      'cases.c1.impact': 'Lab build: live OEE (A × P × Q) dashboard from real PLC signals, with downtime events stored in SQL for Pareto analysis.',

      'cases.c4.tag': 'IIoT · Wireless MQTT',
      'cases.c4.title': 'Smart Energy Monitoring — MDB to MQTT Dashboard',
      'cases.c4.problem': 'The Main Distribution Board (MDB) sits too high and far from the server room to pull Industrial LAN cable, leaving plant power demand unmonitored in real time.',
      'cases.c4.arch': 'Applied from 15-day IIoT training: CT Clamp + Power Meter → RS-485 (Modbus RTU) → PLC → HF2211A Wi-Fi Gateway (MQTT) → Node-RED ↔ SQL → Dashboard 2.0 (http://10.x.x.x:1880/dashboard).',
      'cases.c4.impact': 'Lab build: live kW / kWh and peak-demand view without cabling to the board, with history logged to SQL.',

      'cases.c2.tag': 'Core Platform',
      'cases.c2.title': 'Multi-Department Smart Factory Core',
      'cases.c2.problem': 'Master data—org units, employees, materials, machines—lived in separate department spreadsheets with duplicates, free-text typos, and no change history.',
      'cases.c2.arch': 'Modular Rust (Axum + Leptos WASM) & PostgreSQL: one 4M master schema, business rules only on the server, cost-center RBAC, 3-layer UI tokens, and versioned SQL migrations.',
      'cases.c2.impact': 'Pilot running on real plant master data: 47 schema migrations, every release gated by API + browser tests; a full release rehearsal moved 2,882 changed rows with zero mismatches.',

      'cases.c3.tag': '4M & Inventory',
      'cases.c3.title': '4M Master Data & Consumable Stock Control',
      'cases.c3.problem': 'Unlinked machine/die registries and informal consumable tracking triggered line-side stockouts and excess safety stock.',
      'cases.c3.arch': 'Plant → Division → Section hierarchy linked to Machines/Dies/Jigs, automated Short / Risk / Normal / Over status engine, and auditable movement logs.',
      'cases.c3.impact': 'In development: org → machine / die / jig traceability and threshold-based stock status, with every quantity change written to an audit log.',

      'timeline.kicker': 'Career Progression',
      'timeline.heading': 'From Shop-Floor Process to Full-Stack Systems',
      'timeline.sub': 'A decade inside Tier-1 automotive stamping and assembly plants—progressing from hands-on press line engineering to architecting end-to-end Smart Factory platforms.',
      'timeline.org': 'Tier-1 Automotive Plant',
      'timeline.r3.role': 'Smart Factory & Production Systems Engineer',
      'timeline.r3.desc': 'Architecting unified shop-floor software platforms (Rust, TypeScript, PostgreSQL) covering real-time OEE telemetry, 4M master data, preventive maintenance, and 3-mode Factory HMI standards.',
      'timeline.r2.role': 'Senior Production & Lean Improvement Engineer',
      'timeline.r2.desc': 'Led OEE loss-tree analysis, SMED die changeover reduction, MTBF/MTTR breakdown elimination, and standardized 4M change management across press and assembly lines.',
      'timeline.r1.role': 'Production & Stamping Process Engineer',
      'timeline.r1.desc': 'Managed tandem & progressive stamping operations, cycle-time balancing, die/jig readiness, and quality defect containment on high-volume automotive lines.',

      'arch.p1.title': '3-Layer Zero-Hex Tokens',
      'arch.p1.desc': 'One design grammar from office desks to 55-inch Factory HMI Andon displays.',
      'arch.p2.title': 'Server-First Business Rules',
      'arch.p2.desc': 'OEE math, Min/Max thresholds, and RBAC live once on the server—never duplicated.',
      'arch.p3.title': 'Strict Module Boundaries',
      'arch.p3.desc': 'Independent department modules share canonical 4M tables without tangled dependencies.',

      'skills.kicker': 'Cross-Disciplinary Capability',
      'skills.title': 'Skills & Architecture Stack',
      'skills.sub': 'Combining practical automotive shop-floor engineering with production-grade full-stack software development.',
      'skills.mfg.title': 'Manufacturing & Lean Engineering',
      'skills.mfg.badge': 'Shop Floor · 10 yrs',
      'skills.mfg.s1': 'Automotive Stamping & Assembly Operations',
      'skills.mfg.s2': 'OEE Loss-Tree, SMED & Cycle-Time Balancing',
      'skills.mfg.s3': '4M Change Management & Master Data Governance',
      'skills.mfg.s4': 'TPM, Breakdown Analysis (MTBF / MTTR) & IATF 16949',
      'skills.ot.title': 'OT Telemetry & Factory HMI',
      'skills.ot.badge': 'Edge / HMI',
      'skills.ot.desc': 'Real-time PLC cycle capture, press stroke counters, die ID verification, and zero-scroll 100vh Andon screens built for harsh shop-floor visibility.',
      'skills.ds.title': 'UI Systems & Architecture',
      'skills.ds.badge': 'Standards',
      'skills.ds.desc': '3-layer zero-hex CSS tokens, 9-state 0px-shift controls, sticky data tables, and strict server-side domain boundaries across plant modules.',
      'skills.tech.title': 'Full-Stack Industrial Software',
      'skills.tech.badge': 'Production',
      'skills.tech.s1': 'Rust (Axum, Leptos WASM, SQLx)',
      'skills.tech.s2': 'TypeScript / JavaScript / Node.js / React',
      'skills.tech.s3': 'PostgreSQL Schema Design, Migrations & Query Tuning',
      'skills.tech.s5': 'Design Systems, Responsive Web & Offline-Capable Assets',

      'cta.kicker': 'Get In Touch',
      'cta.title': 'Let\u2019s Build Resilient Smart Factory Systems',
      'cta.sub': 'Interested in shop-floor digitalization, real-time OEE telemetry, 4M master platforms, or industrial full-stack engineering? Reach out directly.',

      'footer.note': 'Public portfolio showcase. All live demo metrics, machine codes, cost centers, and personnel records are 100% synthetic demonstration data.'
    },
    th: {
      'brand.role': 'วิศวกรการผลิตและระบบ Smart Factory',
      'nav.overview': 'ภาพรวม',
      'nav.demos': 'เดโมโต้ตอบได้',
      'nav.aiDelivery': 'การบริหารด้วย AI',
      'nav.cases': 'กรณีศึกษา',
      'nav.career': 'เส้นทางอาชีพ',
      'nav.skills': 'ทักษะ',
      'nav.contact': 'ติดต่อ',
      'theme.light': 'สว่าง',
      'theme.dark': 'มืด',
      'theme.hmi': 'HMI',
      'density.comfort': 'สบายตา',
      'density.compact': 'กระชับ',

      'hero.kicker': 'วิศวกรรมการผลิต & ระบบโรงงานอัจฉริยะ',
      'hero.title1': 'วิศวกรรมหน้างานผลิตผสาน',
      'hero.title2': 'ระบบ Smart Factory แบบ Full-Stack',
      'hero.lead': 'ประสบการณ์ 10 ปีในงานปั๊มขึ้นรูปและประกอบชิ้นส่วนยานยนต์ Tier-1 ผสานสถาปัตยกรรมซอฟต์แวร์สมัยใหม่ พัฒนาระบบ OEE เรียลไทม์ ฐานข้อมูลกลาง 4M และหน้าจอ Factory HMI 100vh ด้วย Rust, TypeScript และ PostgreSQL',
      'hero.ctaDemos': 'ทดลองเล่น Live Demos',
      'hero.ctaGithub': 'โปรไฟล์ GitHub',
      'hero.stat1': '10 ปี วิศวกรรมการผลิต',
      'hero.stat2': 'Rust + Full-Stack',
      'hero.stat3': 'ระบบ 4M & OEE',

      'profile.badge': 'ยานยนต์ Tier-1 · OT + IT',
      'profile.role': 'วิศวกรระบบ Smart Factory และการผลิต',

      'demos.kicker': 'ระบบจำลองแบบโต้ตอบได้',
      'demos.title': 'Live Smart Factory Demos',
      'demos.sub': 'ทดลองใช้งานระบบจำลองบนเบราว์เซอร์ด้วยข้อมูลสมมติ 100% (Demo Plant) สลับโมดูลด้านล่าง หรือเปลี่ยนธีม สว่าง / มืด / Factory HMI ได้ทันที',
      'demos.badge': 'ข้อมูลจำลอง 100% (Synthetic)',
      'demos.tab1': 'Smart OEE & หน้าจอ HMI',
      'demos.tab2': 'ฐานข้อมูล 4M & ผังองค์กร',
      'demos.tab3': 'ระบบมาตรฐาน UI Design',

      'ai.kicker': 'แนวทางการทำงาน · กุญแจความสำเร็จทุกโปรเจกต์',
      'ai.title': 'การบริหารและสร้างโปรเจกต์ด้วย AI อย่างเป็นระบบ',
      'ai.sub': 'ในบทบาท System Architect และ Project Owner บน VS Code ผมกำกับ AI เขียนโค้ดหลายตัวภายใต้มาตรฐาน UI/Architecture ที่เขียนไว้ชัดและด่านตรวจคุณภาพอัตโนมัติ เปลี่ยนโจทย์หน้างานผลิตเป็นซอฟต์แวร์ที่ผ่านการทดสอบ ปล่อยใช้งานทีละรอบเล็ก ๆ ที่ตรวจทานได้',
      'ai.badge': 'สถาปนิกระบบนำ · มาตรฐานนำหน้า',
      'ai.visualLabel': 'สถาปัตยกรรมการบริหารและส่งมอบงานด้วย AI',
      'ai.visualBadge': 'VS CODE · MULTI-AI · QUALITY GATES',
      'ai.c1.tag': 'ที่มาและเหตุผล',
      'ai.c1.title': '01 · ที่มาและเหตุผล (Background & Why)',
      'ai.c1.desc': 'หน้างานผลิตติดคอขวดจากไฟล์ Excel และใบจดกระดาษที่กระจัดกระจาย ขณะที่การจ้างซอฟต์แวร์จากภายนอกใช้เวลารอนานและปรับแก้ตามหน้างานยาก การนำทีมพัฒนาภายในด้วยวิศวกรการผลิตเองจึงแปลงข้อจำกัดโรงงานจริงสู่ซอฟต์แวร์ได้ตรงจุด',
      'ai.c2.tag': 'มาตรฐานนำหน้า',
      'ai.c2.title': '02 · ธรรมาภิบาลและเวิร์กโฟลว์ Multi-AI',
      'ai.c2.desc': 'ทุกโปรเจกต์เริ่มจากกฎเหล็ก: UI_STANDARD (Token 3 ชั้นไร้สี Hex), ARCHITECTURE_STANDARD (รวมกฎธุรกิจที่เซิร์ฟเวอร์ แยกขอบเขตโมดูลชัด) และโปรโตคอล HANDOFF.md ล็อกไฟล์พร้อมป้าย 🔴 Blocker เพื่อให้ AI หลายตัวทำงานขนานกันได้โดยไม่ชนกัน',
      'ai.c3.tag': 'ปลั๊กอิน & ด่านตรวจคุณภาพ',
      'ai.c3.title': '03 · VS Code + Plugins และ Quality Gates',
      'ai.c3.desc': 'เชื่อมต่อปลั๊กอินใน VS Code เพื่อทำงานจริงแบบอัตโนมัติ—ดึง PDF จาก Google Drive ลงฐานข้อมูล, GitHub PR/CI, จัดการสกีมา PostgreSQL และ Cloudflare Workers—พร้อมบังคับผ่านด่าน check-arch, Stylelint, Unit/API และ Playwright E2E ก่อนทุกการ Push',
      'ai.c4.tag': 'ด่านตรวจที่ใช้จริง',
      'ai.c4.title': '04 · ด่านตรวจคุณภาพที่จับบั๊กได้จริง',
      'ai.c4.desc': 'ทุกรอบปล่อยงานต้องผ่านด่านเดียวกัน: ตรวจโครงสร้าง (เพดานความยาวไฟล์ · ขอบเขตโมดูล · เพดาน CSS ที่ห่างจากมาตรฐานกลาง) · Stylelint · API test บน PostgreSQL จริง · Playwright E2E ติดกัน 4 รอบ · ตัวอย่างที่จับได้ก่อนถึงผู้ใช้: หน้าเว็บล่มเมื่อปิดฟอร์มระหว่างแก้ไข และแท็บเมนูของหน้าใหม่หายไป',
      'ai.stackLabel': 'เครื่องมือและปลั๊กอินหลักที่ใช้ส่งมอบงาน',

      'cases.kicker': 'ผลงานวิศวกรรม (ไม่ระบุชื่อองค์กร)',
      'cases.title': 'กรณีศึกษาทางวิศวกรรม',
      'cases.sub': 'รูปแบบการเปลี่ยนผ่านสู่โรงงานดิจิทัลที่สรุปจากประสบการณ์จริงในโรงงานชิ้นส่วนยานยนต์ระดับ Tier-1',
      'cases.problem': 'ปัญหาหน้างาน',
      'cases.arch': 'สถาปัตยกรรมระบบ',
      'cases.impact': 'ผลลัพธ์ที่ได้',
      'cases.c0.tag': 'แพลตฟอร์มหน้างาน',
      'cases.status.prod': 'ใช้งานจริง · ทุกวัน',
      'cases.c0.title': 'แพลตฟอร์มบริหารหน้างาน — จากกระดาษสู่งานดิจิทัลรายวัน',
      'cases.c0.problem': 'รายงานผลิตรายวัน, downtime, อนุมัติ 4M Change, เช็คชื่อและ PPE, Skill Matrix, LPA และผลตรวจ QA อยู่บนกระดาษและ Excel แยกรายไลน์ — ข้อมูลช้า ไม่ตรงกัน และตรวจย้อนกลับยากตอน audit ลูกค้า / IATF 16949',
      'cases.c0.arch': 'เว็บแอป React 19 + Vite บน Supabase: PostgreSQL พร้อม Row-Level Security · Auth · Realtime · Edge Functions 32 ตัว · แจ้งเตือนอนุมัติผ่าน Telegram · SQL migration มีเวอร์ชัน · จอใช้ได้บนทีวีหน้างานสเปกต่ำและมือถือ',
      'cases.c0.decision': 'สูตร OEE ชุดเดียวคำนวณในฐานข้อมูลและตรึงค่าตอนปิดกะ ฝ่ายผลิต วางแผน และผู้บริหารจึงเห็นตัวเลขเดียวกัน — และคุมสิทธิ์ที่ฐานข้อมูล (RLS) ไม่ใช่แค่ซ่อนปุ่มบนหน้าจอ',
      'cases.c0.impact': 'ใช้งานจริงทุกวันตั้งแต่กลางปี 2026: ผู้ใช้งาน 100+ คนใน 30 วันล่าสุด · มีบันทึกผลิต 27 จาก 30 วันล่าสุด (~4,700 รายการ/เดือน) · ทุกรอบปล่อยผ่าน test อัตโนมัติ 5,000+ กรณี และตรวจหน้าจอ 15 ชุด (ล่ม · มือถือ · พิมพ์ · เลย์เอาต์)',
      'cases.c0.m1': 'ผู้ใช้งาน · 30 วัน',
      'cases.c0.m2': 'วันที่มีบันทึกผลิต',
      'cases.c0.m3': 'schema migration',
      'cases.c0.m4': 'test อัตโนมัติ',
      'cases.c3.decision': 'คำนวณสถานะสต็อก (Short / Risk / Normal / Over) ที่เซิร์ฟเวอร์ครั้งเดียวจากค่า Min/Max ทุกหน้าจอและรายงานจึงได้คำตอบเดียวกัน',
      'cases.c2.decision': 'ล้างข้อมูลจริงบนสำเนาในเครื่องก่อน แล้วส่งขึ้นเฉพาะแถวที่เปลี่ยน — ตรวจชนกับระบบจริง · ทำใน transaction เดียว · บันทึก audit ทุกแถว — แทนการแก้บนระบบจริงด้วยมือ',
      'cases.c4.decision': 'ใช้ Wi-Fi MQTT Gateway แทนการเดินสาย LAN ใหม่ เพราะตู้ MDB สูงและไกลจนค่าเดินสายเป็นต้นทุนหลัก และแบบ publish/subscribe ทำให้ Dashboard ไม่ผูกกับมิเตอร์',
      'cases.c1.decision': 'อ่านข้อมูล PLC ผ่าน SLMP เป็นชั้นอ่านอย่างเดียว ไม่แตะโลจิกความปลอดภัยของไลน์ ติดตั้งหรือถอดออกได้โดยไม่ต้องตรวจรับรองเครื่องใหม่',
      'cases.status.proto': 'กำลังพัฒนา',
      'cases.status.pilot': 'นำร่อง · ข้อมูลจริง',
      'cases.status.lab': 'งานอบรมภาคปฏิบัติ',
      'cases.decision': 'การตัดสินใจหลัก',
      'cases.viewBlueprint': 'ดูโครงสร้างระบบ & อุปกรณ์',

      'cases.c1.tag': 'IIoT · OEE เรียลไทม์',
      'cases.c1.title': 'ระบบ OEE สายการประกอบแบบเรียลไทม์ (IIoT)',
      'cases.c1.problem': 'การจดบันทึกบนกระดาษในสายการประกอบโรงงานยานยนต์ Tier-1 ทำให้มองไม่เห็นการหยุดย่อย (Micro-stop) และสาเหตุเครื่องจักรหยุดจนกว่าจะจบกะ',
      'cases.c1.arch': 'ต่อยอดจากการอบรม IIoT 15 วัน: PLC สายการประกอบ → Mitsubishi FX5U ผ่าน Industrial LAN → Node-RED (SLMP) ↔ MySQL → Dashboard 2.0 (http://10.x.x.x:1880/dashboard)',
      'cases.c1.impact': 'ผลในงานอบรม: Dashboard OEE (A × P × Q) สดจากสัญญาณ PLC จริง เก็บเหตุการณ์หยุดเครื่องลง SQL ไว้วิเคราะห์ Pareto',

      'cases.c4.tag': 'IIoT · Wireless MQTT',
      'cases.c4.title': 'ระบบติดตามพลังงานอัจฉริยะ — MDB สู่ MQTT Dashboard',
      'cases.c4.problem': 'ตู้ไฟหลัก (MDB) อยู่สูงและไกลจากห้องเซิร์ฟเวอร์จนเดินสาย LAN อุตสาหกรรมไม่ได้ ทำให้ไม่สามารถติดตามการใช้ไฟฟ้าและ Peak Demand แบบเรียลไทม์',
      'cases.c4.arch': 'ต่อยอดจากการอบรม IIoT 15 วัน: CT Clamp + Power Meter → RS-485 (Modbus RTU) → PLC → HF2211A Wi-Fi (MQTT) → Node-RED ↔ SQL → Dashboard 2.0 (http://10.x.x.x:1880/dashboard)',
      'cases.c4.impact': 'ผลในงานอบรม: เห็นค่า kW / kWh และ Peak Demand สดโดยไม่ต้องเดินสายถึงตู้ พร้อมเก็บประวัติลง SQL',

      'cases.c2.tag': 'แพลตฟอร์มกลาง',
      'cases.c2.title': 'แพลตฟอร์ม Smart Factory กลางเชื่อมหลายแผนก',
      'cases.c2.problem': 'ข้อมูลหลัก (หน่วยงาน · พนักงาน · วัสดุ · เครื่องจักร) อยู่ในสเปรดชีตแยกตามแผนก มีข้อมูลซ้ำ พิมพ์ผิด และไม่มีประวัติการแก้ไข',
      'cases.c2.arch': 'Rust แบบแยกโมดูล (Axum + Leptos WASM) & PostgreSQL: สกีมา 4M ชุดเดียว · กฎธุรกิจอยู่ที่เซิร์ฟเวอร์เท่านั้น · สิทธิ์ตาม Cost Center · UI Token 3 ชั้น · SQL migration มีเวอร์ชัน',
      'cases.c2.impact': 'นำร่องบนข้อมูลหลักจริงของโรงงาน: 47 migration · ทุกรอบปล่อยผ่าน API + browser test · ซ้อมปล่อยเต็มรอบส่ง 2,882 แถวที่เปลี่ยน ตรงกันทุกแถว',

      'cases.c3.tag': '4M & คลังวัสดุ',
      'cases.c3.title': 'ฐานข้อมูล 4M และควบคุมสต็อกวัสดุสิ้นเปลือง',
      'cases.c3.problem': 'ทะเบียนเครื่องจักร/แม่พิมพ์ไม่เชื่อมโยงกัน และการติดตามวัสดุสิ้นเปลืองไม่เป็นระบบทำให้เกิดของขาดกะทันหันหรือสต็อกล้น',
      'cases.c3.arch': 'ผังองค์กร โรงงาน → ฝ่าย → แผนก เชื่อมกับเครื่องจักร/แม่พิมพ์/จิ๊ก ระบบแจ้งเตือนสถานะ Short / Risk / Normal / Over อัตโนมัติ พร้อมประวัติตรวจสอบย้อนหลัง',
      'cases.c3.impact': 'กำลังพัฒนา: ตรวจย้อนกลับ องค์กร → เครื่องจักร / แม่พิมพ์ / จิ๊ก และสถานะสต็อกตามเกณฑ์ พร้อมบันทึก audit ทุกการเปลี่ยนจำนวน',

      'timeline.kicker': 'เส้นทางสายอาชีพ',
      'timeline.heading': 'จากวิศวกรรมหน้างานสู่สถาปนิกระบบ Full-Stack',
      'timeline.sub': 'หนึ่งทศวรรษในโรงงานปั๊มขึ้นรูปและประกอบชิ้นส่วนยานยนต์ Tier-1 เติบโตจากการคุมไลน์ปั๊มจริงสู่การออกแบบแพลตฟอร์ม Smart Factory ครบวงจร',
      'timeline.org': 'โรงงานชิ้นส่วนยานยนต์ Tier-1',
      'timeline.r3.role': 'วิศวกรระบบ Smart Factory และการผลิต',
      'timeline.r3.desc': 'ออกแบบและพัฒนาแพลตฟอร์มซอฟต์แวร์โรงงาน (Rust, TypeScript, PostgreSQL) ครอบคลุม OEE เรียลไทม์ ฐานข้อมูล 4M ซ่อมบำรุงเชิงป้องกัน และมาตรฐานหน้าจอ HMI 3 โหมด',
      'timeline.r2.role': 'วิศวกรการผลิตอาวุโสและปรับปรุงกระบวนการ (Lean)',
      'timeline.r2.desc': 'นำทีมวิเคราะห์ Loss-Tree ของ OEE ลดเวลาเปลี่ยนแม่พิมพ์ด้วย SMED วิเคราะห์ MTBF/MTTR ลดเครื่องจักรเสีย และวางมาตรฐานการควบคุมการเปลี่ยนแปลง 4M',
      'timeline.r1.role': 'วิศวกรกระบวนการผลิตและปั๊มขึ้นรูป',
      'timeline.r1.desc': 'ดูแลสายการผลิตปั๊มขึ้นรูป Tandem และ Progressive ปรับสมดุล Cycle Time เตรียมความพร้อมแม่พิมพ์/จิ๊ก และควบคุมคุณภาพชิ้นงานปริมาณสูง',

      'arch.p1.title': 'Token 3 ชั้น ไร้สี Hex ตายตัว',
      'arch.p1.desc': 'ไวยากรณ์การออกแบบชุดเดียวตั้งแต่จอสำนักงานจนถึงจอ Andon Factory HMI 55 นิ้ว',
      'arch.p2.title': 'กฎธุรกิจอยู่ที่เซิร์ฟเวอร์',
      'arch.p2.desc': 'สูตร OEE เกณฑ์ Min/Max และสิทธิ์ RBAC อยู่ที่เซิร์ฟเวอร์จุดเดียว ไม่เขียนซ้ำในหน้าเว็บ',
      'arch.p3.title': 'ขอบเขตโมดูลชัดเจน',
      'arch.p3.desc': 'แต่ละแผนกแยกโมดูลอิสระแต่ใช้ตารางกลาง 4M ร่วมกัน ลดการผูกมัดที่ซับซ้อน',

      'skills.kicker': 'ขีดความสามารถข้ามสายงาน',
      'skills.title': 'ทักษะและสถาปัตยกรรมเทคโนโลยี',
      'skills.sub': 'ผสานประสบการณ์วิศวกรรมหน้างานอุตสาหกรรมยานยนต์เข้ากับการพัฒนาซอฟต์แวร์ Full-Stack ระดับใช้งานจริง',
      'skills.mfg.title': 'วิศวกรรมการผลิตและ Lean',
      'skills.mfg.badge': 'หน้างานผลิต · 10 ปี',
      'skills.mfg.s1': 'การผลิตปั๊มขึ้นรูปและประกอบชิ้นส่วนยานยนต์',
      'skills.mfg.s2': 'วิเคราะห์ OEE Loss-Tree, SMED และปรับสมดุลไลน์',
      'skills.mfg.s3': 'การจัดการการเปลี่ยนแปลง 4M และธรรมาภิบาลข้อมูลหลัก',
      'skills.mfg.s4': 'TPM, วิเคราะห์เครื่องจักรเสีย (MTBF / MTTR) & IATF 16949',
      'skills.ot.title': 'เทเลเมทรีหน้างาน & Factory HMI',
      'skills.ot.badge': 'Edge / HMI',
      'skills.ot.desc': 'รับสัญญาณ Cycle จาก PLC นับสโตรกเครื่องปั๊ม ตรวจสอบรหัสแม่พิมพ์ และหน้าจอ Andon 100vh คอนทราสต์สูงไร้สโครลสำหรับหน้างานจริง',
      'skills.ds.title': 'ระบบมาตรฐาน UI & สถาปัตยกรรม',
      'skills.ds.badge': 'มาตรฐานระบบ',
      'skills.ds.desc': 'CSS Token 3 ชั้นไร้สี Hex ปุ่มและช่องกรอก 9 สถานะไม่ขยับ (0px Shift) ตาราง Sticky และขอบเขตโดเมนเซิร์ฟเวอร์ชัดเจน',
      'skills.tech.title': 'ซอฟต์แวร์อุตสาหกรรม Full-Stack',
      'skills.tech.badge': 'ระดับใช้งานจริง',
      'skills.tech.s1': 'Rust (Axum, Leptos WASM, SQLx)',
      'skills.tech.s2': 'TypeScript / JavaScript / Node.js / React',
      'skills.tech.s3': 'ออกแบบฐานข้อมูล Migration และปรับแต่ง PostgreSQL',
      'skills.tech.s5': 'Design Systems, Responsive Web & Offline-Capable Assets',

      'cta.kicker': 'ติดต่อพูดคุย',
      'cta.title': 'ร่วมสร้างระบบ Smart Factory ที่เสถียรและใช้งานได้จริง',
      'cta.sub': 'สนใจงานเปลี่ยนผ่านโรงงานสู่ดิจิทัล ระบบ OEE เรียลไทม์ ฐานข้อมูลกลาง 4M หรือการพัฒนาซอฟต์แวร์อุตสาหกรรม สามารถติดต่อได้โดยตรง',

      'footer.note': 'เว็บไซต์พอร์ตโฟลิโอสาธารณะ ตัวเลข KPI รหัสเครื่องจักร Cost Center และรายชื่อพนักงานในเดโมทั้งหมดเป็นข้อมูลจำลอง 100%'
    }
  };

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      /* ignore storage quota or privacy restrictions */
    }
  }

  function syncThemeButtons(theme) {
    document.querySelectorAll('[data-theme-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-theme-btn') === theme ? 'true' : 'false');
    });
  }

  function applyTheme(theme) {
    const valid = theme === 'dark' || theme === 'hmi' ? theme : 'light';
    document.documentElement.dataset.theme = valid;
    syncThemeButtons(valid);
    safeStorageSet(STORAGE_THEME, valid);
  }

  function syncDensityButtons(density) {
    document.querySelectorAll('[data-density-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-density-btn') === density ? 'true' : 'false');
    });
  }

  function applyDensity(density) {
    const valid = density === 'compact' ? 'compact' : 'comfort';
    document.documentElement.dataset.density = valid;
    syncDensityButtons(valid);
    safeStorageSet(STORAGE_DENSITY, valid);
  }

  function applyLang(lang) {
    const valid = lang === 'th' ? 'th' : 'en';
    const dict = I18N[valid] || I18N.en;
    document.documentElement.lang = valid;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === valid ? 'true' : 'false');
    });
    safeStorageSet(STORAGE_LANG, valid);
  }

  function initDemoTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('[data-demo-tab]'));
    const panels = {
      oee: document.getElementById('panel-oee'),
      '4m': document.getElementById('panel-4m'),
      ui: document.getElementById('panel-ui')
    };

    function activateTab(key) {
      tabs.forEach(function (tab) {
        const isTarget = tab.getAttribute('data-demo-tab') === key;
        tab.setAttribute('aria-selected', isTarget ? 'true' : 'false');
      });
      Object.keys(panels).forEach(function (panelKey) {
        const panel = panels[panelKey];
        if (!panel) return;
        panel.hidden = panelKey !== key;
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-demo-tab'));
      });
    });
  }

  function mountVisualsAndDemos() {
    if (typeof window.renderVisuals === 'function') {
      try {
        window.renderVisuals();
      } catch (err) {
        if (window.console && console.error) {
          console.error('[Portfolio] Failed to render visuals', err);
        }
      }
    }

    const mounts = [
      { id: 'demo-oee', fn: 'initOeeDemo' },
      { id: 'demo-4m', fn: 'initMasterDemo' },
      { id: 'demo-ui', fn: 'initUiDemo' }
    ];

    mounts.forEach(function (item) {
      const el = document.getElementById(item.id);
      if (!el) return;
      if (typeof window[item.fn] === 'function') {
        try {
          el.innerHTML = '';
          window[item.fn](el);
        } catch (err) {
          el.innerHTML = '<div class="pf-demo-placeholder">Unable to initialize demo module.</div>';
          if (window.console && console.error) {
            console.error('[Portfolio] Failed to mount ' + item.fn, err);
          }
        }
      }
    });
  }

  function initScrollReveal() {
    const targets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initStickyElevation() {
    const topbar = document.getElementById('pf-topbar');
    if (!topbar) return;

    function update() {
      topbar.classList.toggle('is-scrolled', window.scrollY > 10);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (!btn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
      const open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        btn.focus();
      }
    });
  }

  function initScrollSpy() {
    const links = Array.prototype.slice.call(document.querySelectorAll('.pf-nav .pf-nav-link'));
    const sections = links
      .map(function (link) {
        const href = link.getAttribute('href');
        return href && href.startsWith('#') ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          links.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function initBlueprintTriggers() {
    function openBlueprint(projectId) {
      if (!projectId) return;
      if (typeof window.openProjectBlueprint === 'function') {
        window.openProjectBlueprint(projectId);
      }
    }

    document.querySelectorAll('[data-open-blueprint]').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openBlueprint(btn.getAttribute('data-open-blueprint'));
      });
    });

    document.querySelectorAll('.case-card[data-project]').forEach(function (card) {
      card.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest('a, button')) return;
        openBlueprint(card.getAttribute('data-project'));
      });
    });
  }

  function observeExternalDocumentAttrs() {
    if (!('MutationObserver' in window)) return;
    const observer = new MutationObserver(function () {
      const currentTheme = document.documentElement.dataset.theme || 'light';
      const currentDensity = document.documentElement.dataset.density || 'comfort';
      syncThemeButtons(currentTheme);
      syncDensityButtons(currentDensity);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-density']
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const savedTheme = safeStorageGet(STORAGE_THEME) || document.documentElement.dataset.theme || 'light';
    const savedDensity = safeStorageGet(STORAGE_DENSITY) || document.documentElement.dataset.density || 'comfort';
    const savedLang = safeStorageGet(STORAGE_LANG) || 'en';

    applyTheme(savedTheme);
    applyDensity(savedDensity);
    applyLang(savedLang);

    document.querySelectorAll('[data-theme-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-theme-btn'));
      });
    });

    document.querySelectorAll('[data-density-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyDensity(btn.getAttribute('data-density-btn'));
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang-btn'));
      });
    });

    initMobileMenu();
    initStickyElevation();
    initDemoTabs();
    initBlueprintTriggers();
    initScrollSpy();
    initScrollReveal();
    observeExternalDocumentAttrs();
    mountVisualsAndDemos();
  });
})();
