/* ==========================================================================
   Smart Factory Portfolio — Interactive Project Architecture Blueprint Modal
   Exports: window.openProjectBlueprint(projectId)
   Style:   Technical Architecture Infographic (dark slate blueprint canvas,
            glowing emerald/cyan/amber borders, clickable vector nodes,
            bilingual EN/TH inspector bar, zero hardcoded hex colors).
   ========================================================================== */
(function () {
  'use strict';

  const MODAL_ID = 'sf-blueprint-modal';
  const STYLE_ID = 'sf-blueprints-style';

  const UI_STRINGS = {
    en: {
      modalLabel: 'Project Architecture Blueprint',
      close: 'Close blueprint modal',
      hint: 'Click or press Enter on any architecture node to inspect hardware, protocol & data role',
      inspectorTitle: 'Selected Component Inspector',
      fieldHardware: 'Hardware / Runtime',
      fieldProtocol: 'Protocol / Interface',
      fieldRole: 'Data Role & Engineering Note',
      stackLabel: 'Hardware & Tech Stack',
      anonymizedNote: '100% Anonymized Architecture · Placeholder IPs (10.x.x.x)',
      switchLabel: 'Switch blueprint'
    },
    th: {
      modalLabel: 'พิมพ์เขียวสถาปัตยกรรมระบบ',
      close: 'ปิดหน้าต่างสถาปัตยกรรม',
      hint: 'คลิกหรือกด Enter ที่โหนดใดก็ได้ในแผนผังเพื่อดูรายละเอียดฮาร์ดแวร์ โปรโตคอล และบทบาทข้อมูล',
      inspectorTitle: 'รายละเอียดองค์ประกอบที่เลือก',
      fieldHardware: 'ฮาร์ดแวร์ / รันไทม์',
      fieldProtocol: 'โปรโตคอล / การเชื่อมต่อ',
      fieldRole: 'บทบาทข้อมูลและหมายเหตุวิศวกรรม',
      stackLabel: 'ฮาร์ดแวร์และเทคโนโลยีที่ใช้',
      anonymizedNote: 'สถาปัตยกรรมจำลองที่ไม่ระบุชื่อองค์กร 100% · IP สมมติ (10.x.x.x)',
      switchLabel: 'สลับดูพิมพ์เขียวโครงการ'
    }
  };

  /* ------------------------------------------------------------------------
     4 COMPLETE ANONYMIZED PROJECT BLUEPRINTS
     ------------------------------------------------------------------------ */
  const BLUEPRINTS = {
    'assembly-oee': {
      id: 'assembly-oee',
      code: 'BP-01',
      shortLabel: { en: '01 · Assembly Line OEE', th: '01 · ระบบ OEE ไลน์ประกอบ' },
      title: {
        en: 'Assembly Line OEE — Real-Time IIoT System',
        th: 'ระบบ Assembly Line OEE แบบเรียลไทม์ (IIoT)'
      },
      subtitle: {
        en: 'Non-invasive PLC telemetry pipeline from shop-floor assembly line to plant-wide intranet dashboards.',
        th: 'ท่อส่งข้อมูลสัญญาณ PLC จากไลน์ประกอบหน้างานสู่แดชบอร์ด OEE ภายในโรงงานโดยไม่กระทบ Safety Logic'
      },
      contextBadge: {
        en: 'Applied from 15-Day IIoT Intensive Training (Bang Phra, 2026)',
        th: 'ต่อยอดจากการอบรมหลักสูตร IIoT 15 วัน (บางพระ)'
      },
      stack: [
        'Mitsubishi PLC FX5U',
        'Industrial LAN',
        'MC Protocol / SLMP',
        'Node-RED',
        'MySQL',
        'Node-RED Dashboard 2.0',
        'On-Premise Factory Server'
      ],
      defaultNode: 'fx5u',
      zones: [
        { x: 16, y: 52, w: 230, h: 332, tone: 'amber', label: { en: '01 · SHOP FLOOR (OT)', th: '01 · หน้างานผลิต (OT)' } },
        { x: 304, y: 52, w: 346, h: 332, tone: 'emerald', label: { en: '02 · ON-PREMISE FACTORY SERVER', th: '02 · เซิร์ฟเวอร์ภายในโรงงาน' } },
        { x: 700, y: 52, w: 204, h: 332, tone: 'cyan', label: { en: '03 · PLANT INTRANET', th: '03 · เครือข่ายภายในโรงงาน' } }
      ],
      edges: [
        {
          d: 'M 131 186 L 131 254',
          tone: 'amber',
          pill: { x: 131, y: 220, w: 122, text: 'Industrial LAN' }
        },
        {
          d: 'M 234 312 L 275 312 L 275 138 L 316 138',
          tone: 'emerald',
          pill: { x: 275, y: 224, w: 82, text: 'MC / SLMP' }
        },
        {
          d: 'M 412 190 L 412 254',
          tone: 'emerald',
          bidirectional: true,
          pill: { x: 364, y: 222, w: 78, text: 'SQL WRITE' }
        },
        {
          d: 'M 542 258 L 542 194',
          tone: 'cyan',
          pill: { x: 590, y: 222, w: 82, text: 'SQL QUERY' }
        },
        {
          d: 'M 636 138 L 710 138',
          tone: 'cyan',
          pill: { x: 674, y: 114, w: 76, text: 'HTTP :1880' }
        },
        {
          d: 'M 802 190 L 802 254',
          tone: 'cyan',
          pill: { x: 802, y: 222, w: 108, text: 'Intranet LAN' }
        }
      ],
      nodes: [
        {
          id: 'line-plc',
          x: 28, y: 86, w: 206, h: 100,
          tone: 'amber',
          icon: 'plc-line',
          layer: { en: 'Shop Floor · OT', th: 'หน้างานผลิต · OT' },
          title: { en: 'Assembly Line PLC', th: 'Assembly Line PLC' },
          sub: { en: 'Line Controller · Cycle & Faults', th: 'คอนโทรลเลอร์หลัก · นับชิ้น/แจ้งเสีย' },
          tag: 'READ-ONLY TAP',
          hardware: {
            en: 'Existing Assembly Line PLC controlling station interlocks, cycle-complete bits, and machine fault coils.',
            th: 'PLC หลักของไลน์ประกอบที่ควบคุมจังหวะเครื่องจักร สัญญาณจบไซเคิล และสถานะเครื่องจักรหยุด'
          },
          protocol: {
            en: 'Industrial LAN / Ethernet (isolated OT segment, read-only register access).',
            th: 'Industrial LAN / Ethernet (เครือข่าย OT แยกส่วน อ่านค่าแบบ Read-Only)'
          },
          role: {
            en: 'Provides raw cycle count, running state, and alarm registers cleanly without modifying existing line safety logic.',
            th: 'ส่งค่าจำนวนชิ้นงาน สถานะเดินเครื่อง และสัญญาณเตือนโดยไม่ต้องแก้ไขโปรแกรม Safety Logic เดิมของไลน์ผลิต'
          }
        },
        {
          id: 'fx5u',
          x: 28, y: 258, w: 206, h: 108,
          tone: 'emerald',
          icon: 'fx5u',
          layer: { en: 'Shop Floor · OT Bridge', th: 'หน้างานผลิต · ตัวกลาง OT' },
          title: { en: 'Mitsubishi PLC FX5U', th: 'Mitsubishi PLC FX5U' },
          sub: { en: 'Reads Target Devices / Registers', th: 'อ่านค่า Devices / Registers เป้าหมาย' },
          tag: 'SLMP READY',
          hardware: {
            en: 'Mitsubishi Electric MELSEC iQ-F FX5U PLC with built-in Ethernet port acting as dedicated OEE data concentrator.',
            th: 'Mitsubishi Electric MELSEC iQ-F FX5U พร้อมพอร์ต Ethernet ในตัว ทำหน้าที่รวบรวมข้อมูล OEE โดยเฉพาะ'
          },
          protocol: {
            en: 'Reads Assembly Line PLC over Industrial LAN; exposes clean registers via MC Protocol / SLMP (TCP/IP).',
            th: 'อ่านค่าจาก PLC ไลน์ผลิตผ่าน Industrial LAN และส่งออกผ่าน MC Protocol / SLMP (TCP/IP)'
          },
          role: {
            en: 'Buffers and maps target D/M registers cleanly so the server polls one safe edge PLC instead of touching line safety logic.',
            th: 'พักและจัดเรียงรีจิสเตอร์ D/M เป้าหมายอย่างเป็นระเบียบ เพื่อให้เซิร์ฟเวอร์ดึงข้อมูลจากจุดเดียวโดยไม่กระทบไลน์ผลิต'
          }
        },
        {
          id: 'nodered-ingest',
          x: 318, y: 86, w: 152, h: 104,
          tone: 'emerald',
          icon: 'nodered',
          layer: { en: 'On-Premise Server', th: 'เซิร์ฟเวอร์โรงงาน' },
          title: { en: 'Node-RED · Flow 1', th: 'Node-RED · Flow 1' },
          sub: { en: 'Poll PLC → Write SQL', th: 'อ่าน PLC → บันทึก SQL' },
          tag: 'MC PROTOCOL',
          hardware: {
            en: 'Node-RED runtime hosted on On-Premise Factory Server (local LAN, zero external cloud dependency).',
            th: 'Node-RED รันบนเซิร์ฟเวอร์ภายในโรงงาน (On-Premise ทำงานได้ต่อเนื่องแม้ไม่มีอินเทอร์เน็ต)'
          },
          protocol: {
            en: 'MC Protocol / SLMP over LAN (polling) → Parameterized SQL INSERT/UPDATE to MySQL.',
            th: 'ดึงค่าผ่าน MC Protocol / SLMP บน LAN → แปลงโครงสร้างและเขียนลง MySQL ด้วย SQL'
          },
          role: {
            en: 'Flow 1 reads FX5U devices at fixed intervals, detects cycle edges and downtime transitions, and writes normalized records to MySQL.',
            th: 'Flow 1 อ่านรีจิสเตอร์จาก FX5U ตามรอบเวลา ตรวจจับจังหวะจบชิ้นงานและช่วงหยุดเครื่อง แล้วบันทึกลงฐานข้อมูล MySQL'
          }
        },
        {
          id: 'mysql-db',
          x: 366, y: 258, w: 222, h: 108,
          tone: 'emerald',
          icon: 'database',
          layer: { en: 'On-Premise Server · Storage', th: 'เซิร์ฟเวอร์โรงงาน · ฐานข้อมูล' },
          title: { en: 'MySQL Database', th: 'ฐานข้อมูล MySQL' },
          sub: { en: 'Shift Output · Cycle · Downtime', th: 'ยอดผลิตกะ · Cycle Time · Downtime' },
          tag: 'SQL :3306',
          hardware: {
            en: 'Relational MySQL Server running on On-Premise Factory Server with indexed shift/timestamp tables.',
            th: 'MySQL Server บนเซิร์ฟเวอร์ภายในโรงงาน พร้อมดัชนีตารางตามกะและเวลาสำหรับการสืบค้นเร็ว'
          },
          protocol: {
            en: 'Local TCP SQL connection (Port 3306, restricted to internal server/intranet).',
            th: 'เชื่อมต่อผ่าน TCP SQL ภายในเครื่อง (Port 3306 จำกัดสิทธิ์เฉพาะเครือข่ายภายใน)'
          },
          role: {
            en: 'Persists shift output counts, cycle-time history, and downtime event logs for both live OEE calculation and historical Pareto review.',
            th: 'จัดเก็บยอดผลิตรายกะ ประวัติ Cycle Time และบันทึกการหยุดเครื่องเพื่อคำนวณ OEE สดและวิเคราะห์ย้อนหลัง'
          }
        },
        {
          id: 'nodered-dash',
          x: 484, y: 86, w: 152, h: 104,
          tone: 'cyan',
          icon: 'dashboard',
          layer: { en: 'On-Premise Server · UI', th: 'เซิร์ฟเวอร์โรงงาน · UI' },
          title: { en: 'Node-RED · Flow 2', th: 'Node-RED · Flow 2' },
          sub: { en: 'Query SQL → Dash 2.0', th: 'คิวรี SQL → แดชบอร์ด' },
          tag: 'FLOW 2 · OEE',
          hardware: {
            en: 'Node-RED Dashboard 2.0 (@flowfuse/node-red-dashboard) served from the same On-Premise Factory Server.',
            th: 'Node-RED Dashboard 2.0 ที่ให้บริการจากเซิร์ฟเวอร์โรงงานเครื่องเดียวกัน'
          },
          protocol: {
            en: 'Scheduled SQL SELECT queries → WebSocket push to connected intranet browsers.',
            th: 'คิวรีข้อมูลจาก MySQL ตามรอบ → ส่งอัปเดตแบบเรียลไทม์ผ่าน WebSocket สู่เบราว์เซอร์'
          },
          role: {
            en: 'Flow 2 queries MySQL for current shift Availability, Performance, Quality, and downtime Pareto, then renders live Dashboard 2.0 widgets.',
            th: 'Flow 2 ดึงข้อมูลจาก MySQL คำนวณค่า A × P × Q และกราฟหยุดเครื่องประจำกะ ส่งแสดงผลบน Dashboard 2.0 ทันที'
          }
        },
        {
          id: 'intranet-dash',
          x: 712, y: 86, w: 180, h: 104,
          tone: 'cyan',
          icon: 'web',
          layer: { en: 'Plant Intranet · Endpoint', th: 'เครือข่ายโรงงาน · เว็บแอป' },
          title: { en: 'Dashboard 2.0 Web', th: 'Dashboard 2.0 Web' },
          sub: { en: '10.x.x.x:1880/dashboard', th: '10.x.x.x:1880/dashboard' },
          tag: 'ZERO INSTALL',
          hardware: {
            en: 'Browser-served responsive web UI accessible from any authorized device on the plant intranet.',
            th: 'เว็บแอปพลิเคชันแบบ Responsive เปิดดูได้ทันทีผ่านเบราว์เซอร์บนเครือข่ายภายในโรงงาน'
          },
          protocol: {
            en: 'HTTP / WebSocket on Plant Intranet (`http://10.x.x.x:1880/dashboard`).',
            th: 'HTTP / WebSocket ผ่าน Plant Intranet (`http://10.x.x.x:1880/dashboard`)'
          },
          role: {
            en: 'Single plant-wide URL requiring zero client software installation—instant access for production, maintenance, and management.',
            th: 'เข้าดูผ่าน URL กลางเพียงจุดเดียวโดยไม่ต้องลงโปรแกรมเพิ่ม รองรับทั้งฝ่ายผลิต ซ่อมบำรุง และผู้บริหาร'
          }
        },
        {
          id: 'intranet-clients',
          x: 712, y: 258, w: 180, h: 108,
          tone: 'cyan',
          icon: 'screens',
          layer: { en: 'Plant Intranet · Clients', th: 'เครือข่ายโรงงาน · จอแสดงผล' },
          title: { en: 'TV · PC · Tablet', th: 'จอทีวี · พีซี · แท็บเล็ต' },
          sub: { en: 'Real-Time OEE Monitoring', th: 'ติดตาม OEE สดทั้งองค์กร' },
          tag: 'MULTI-DEVICE',
          hardware: {
            en: 'Line-side Factory TVs (Andon), Supervisor Office PCs, and Mobile Tablets on Plant Wi-Fi.',
            th: 'จอทีวีหน้าไลน์ผลิต (Andon), เครื่องคอมพิวเตอร์หัวหน้างาน และแท็บเล็ตบน Wi-Fi โรงงาน'
          },
          protocol: {
            en: 'Standard Chromium / Edge / Safari browser over Plant LAN & Wi-Fi.',
            th: 'เบราว์เซอร์มาตรฐาน (Chrome / Edge / Safari) ผ่านสาย LAN และ Wi-Fi ภายในโรงงาน'
          },
          role: {
            en: 'Delivers live OEE status, target vs. actual gap, and stoppage alerts across the organization for rapid shop-floor response.',
            th: 'แสดงสถานะ OEE สด ยอดเป้าหมายเทียบยอดจริง และแจ้งเตือนการหยุดเครื่องทั่วทั้งองค์กรเพื่อแก้ปัญหาได้ทันท่วงที'
          }
        }
      ]
    },

    'smart-energy': {
      id: 'smart-energy',
      code: 'BP-02',
      shortLabel: { en: '02 · Smart Energy', th: '02 · ระบบพลังงานอัจฉริยะ' },
      title: {
        en: 'Smart Energy Monitoring — IIoT Wireless MQTT',
        th: 'ระบบ Smart Energy Monitoring ไร้สายผ่าน MQTT (IIoT)'
      },
      subtitle: {
        en: 'Non-invasive MDB power metering bridged over Plant Wi-Fi MQTT to solve elevated/remote panel cabling constraints.',
        th: 'วัดพลังงานจากตู้ MDB แบบไร้การตัดต่อไฟ ส่งผ่านเกตเวย์ Wi-Fi MQTT แก้ปัญหาตู้ไฟอยู่สูงและไกลเกินเดินสาย LAN'
      },
      contextBadge: {
        en: 'Applied from 15-Day IIoT Intensive Training (Bang Phra, 2026)',
        th: 'ต่อยอดจากการอบรมหลักสูตร IIoT 15 วัน (บางพระ)'
      },
      stack: [
        'CT Clamp (MDB)',
        'Power Meter',
        'RS-485 / Modbus RTU',
        'PLC',
        'HF2211A Wi-Fi',
        'MQTT',
        'Node-RED',
        'SQL',
        'Dashboard 2.0'
      ],
      defaultNode: 'hf2211a-gw',
      zones: [
        { x: 16, y: 52, w: 248, h: 332, tone: 'amber', label: { en: '01 · MDB & FIELD OT', th: '01 · ตู้ไฟ MDB และหน้างาน OT' } },
        { x: 310, y: 52, w: 280, h: 332, tone: 'emerald', label: { en: '02 · WIRELESS BRIDGE & SERVER', th: '02 · เชื่อมไร้สายและเซิร์ฟเวอร์' } },
        { x: 636, y: 52, w: 268, h: 332, tone: 'cyan', label: { en: '03 · STORAGE & INTRANET', th: '03 · ฐานข้อมูลและแดชบอร์ด' } }
      ],
      edges: [
        {
          d: 'M 140 192 L 140 252',
          tone: 'amber',
          pill: { x: 140, y: 222, w: 126, text: 'RS-485 · MODBUS' }
        },
        {
          d: 'M 250 309 L 287 309 L 287 139 L 322 139',
          tone: 'amber',
          pill: { x: 287, y: 224, w: 86, text: 'ETH LAN' }
        },
        {
          d: 'M 450 192 L 450 252',
          tone: 'emerald',
          pill: { x: 450, y: 222, w: 124, text: 'WI-FI · MQTT' }
        },
        {
          d: 'M 576 309 L 648 309',
          tone: 'emerald',
          pill: { x: 613, y: 286, w: 70, text: 'SQL WRITE' }
        },
        {
          d: 'M 770 254 L 770 194',
          tone: 'cyan',
          pill: { x: 770, y: 224, w: 118, text: 'SQL QUERY / WS' }
        }
      ],
      nodes: [
        {
          id: 'mdb-meter',
          x: 30, y: 86, w: 220, h: 106,
          tone: 'amber',
          icon: 'meter',
          layer: { en: 'MDB Panel · Sensing', th: 'ตู้ไฟ MDB · ตรวจวัดพลังงาน' },
          title: { en: 'CT Clamp & Power Meter', th: 'CT Clamp & Power Meter' },
          sub: { en: 'kW · kWh · V · A · Power Factor', th: 'วัดค่า kW · kWh · V · A · PF' },
          tag: 'MDB FEEDERS',
          hardware: {
            en: 'Split-core CT Clamps on Main Distribution Board (MDB) feeders paired with a 3-phase digital Power Meter.',
            th: 'CT Clamp แบบคล้องสายบนตู้จ่ายไฟหลัก (MDB) เชื่อมต่อ Power Meter ดิจิทัล 3 เฟสโดยไม่ต้องดับไฟไลน์ผลิต'
          },
          protocol: {
            en: 'Non-invasive CT current sensing → RS-485 (Modbus RTU) holding registers for live kW, kWh, Voltage, Current, and PF.',
            th: 'วัดกระแสแบบไม่ตัดต่อสาย → ส่งออกค่า kW, kWh, แรงดัน, กระแส และ Power Factor ผ่าน RS-485 (Modbus RTU)'
          },
          role: {
            en: 'Captures continuous real-time plant electrical load and power quality metrics directly at the main MDB feeders.',
            th: 'ตรวจวัดโหลดไฟฟ้าและคุณภาพกำลังไฟฟ้าแบบเรียลไทม์ต่อเนื่องโดยตรงจากตู้จ่ายไฟหลักของโรงงาน'
          }
        },
        {
          id: 'field-plc',
          x: 30, y: 254, w: 220, h: 110,
          tone: 'amber',
          icon: 'plc-line',
          layer: { en: 'Field Controller · OT', th: 'คอนโทรลเลอร์หน้างาน · OT' },
          title: { en: 'PLC (RS-485 Master)', th: 'PLC (RS-485 Master)' },
          sub: { en: 'Modbus RTU Register Polling', th: 'อ่านค่ารีจิสเตอร์ผ่าน Modbus RTU' },
          tag: 'RS-485 MASTER',
          hardware: {
            en: 'Field-side industrial PLC with RS-485 serial interface and Ethernet LAN port installed near the MDB enclosure.',
            th: 'PLC อุตสาหกรรมหน้างานพร้อมพอร์ต RS-485 และ Ethernet LAN ติดตั้งใกล้ตู้ไฟ MDB'
          },
          protocol: {
            en: 'Polls Power Meter energy registers reliably via RS-485 (Modbus RTU); links to gateway via Ethernet LAN.',
            th: 'ทำหน้าที่เป็น RS-485 Master ดึงค่าพลังงานจาก Power Meter ผ่าน Modbus RTU แล้วส่งต่อทางสาย Ethernet LAN'
          },
          role: {
            en: 'Guarantees deterministic polling, CRC error handling, and clean register buffering before wireless uplink.',
            th: 'ควบคุมรอบการอ่านค่าให้เสถียร ตรวจสอบความถูกต้องของข้อมูลและพักค่าพลังงานก่อนส่งขึ้นเครือข่ายไร้สาย'
          }
        },
        {
          id: 'hf2211a-gw',
          x: 324, y: 86, w: 252, h: 106,
          tone: 'emerald',
          icon: 'wifi-gw',
          layer: { en: 'Wireless Bridge · IIoT', th: 'เกตเวย์ไร้สาย · IIoT' },
          title: { en: 'HF2211A Wi-Fi Gateway', th: 'HF2211A Wi-Fi Gateway' },
          sub: { en: 'Ethernet LAN → Plant Wi-Fi MQTT', th: 'รับ LAN จาก PLC ส่ง MQTT ผ่าน Wi-Fi' },
          tag: 'ZERO LAN PULL',
          hardware: {
            en: 'Industrial HF2211A Ethernet-to-Wi-Fi gateway inside the MDB cabinet bridging PLC LAN onto Plant Wi-Fi.',
            th: 'เกตเวย์อุตสาหกรรม HF2211A ในตู้หน้างาน เชื่อมต่อ PLC ผ่านสาย LAN สั้นแล้วส่งขึ้น Plant Wi-Fi'
          },
          protocol: {
            en: 'Ethernet LAN input from PLC → lightweight MQTT publish over Plant Wi-Fi to the on-premise broker.',
            th: 'รับข้อมูลผ่าน Ethernet LAN จาก PLC → ส่งออกด้วยโปรโตคอล MQTT ผ่าน Plant Wi-Fi ไปยังเซิร์ฟเวอร์โรงงาน'
          },
          role: {
            en: 'Solves the real factory constraint where the MDB panel is too high/far to pull LAN cable to the server room—cutting installation cost and downtime.',
            th: 'แก้โจทย์หน้างานจริงที่ตู้ MDB อยู่สูงและไกลเกินกว่าจะเดินสาย LAN กลับห้องเซิร์ฟเวอร์ ช่วยลดต้นทุนและเวลาติดตั้ง'
          }
        },
        {
          id: 'nodered-mqtt',
          x: 324, y: 254, w: 252, h: 110,
          tone: 'emerald',
          icon: 'nodered',
          layer: { en: 'Broker & Ingestion · Server', th: 'รับส่งข้อมูล · เซิร์ฟเวอร์โรงงาน' },
          title: { en: 'Node-RED (MQTT → SQL)', th: 'Node-RED (MQTT → SQL)' },
          sub: { en: 'Subscribe Topics · Validate · Write', th: 'รับ MQTT · ตรวจสอบ · บันทึก SQL' },
          tag: 'ON-PREM SERVER',
          hardware: {
            en: 'On-Premise Factory Server hosting local MQTT Broker and Node-RED ingestion flows with zero cloud dependency.',
            th: 'เซิร์ฟเวอร์ภายในโรงงาน (On-Premise) ที่รัน MQTT Broker และ Node-RED Flow โดยไม่ต้องพึ่งพาคลาวด์ภายนอก'
          },
          protocol: {
            en: 'Subscribes to Plant MQTT energy topics → validates payload ranges → executes parameterized SQL writes.',
            th: 'Subscribe หัวข้อ MQTT พลังงาน → ตรวจสอบความถูกต้องของข้อมูล → บันทึกเข้าฐานข้อมูล SQL อัตโนมัติ'
          },
          role: {
            en: 'Decouples field wireless bursts from database storage, filters noise, and computes shift kWh intervals cleanly.',
            th: 'รับข้อมูลจากฝั่งไร้สายอย่างยืดหยุ่น กรองค่าผิดปกติ และคำนวณหน่วยพลังงานรายกะก่อนบันทึกลงฐานข้อมูล'
          }
        },
        {
          id: 'energy-sql',
          x: 650, y: 254, w: 240, h: 110,
          tone: 'cyan',
          icon: 'database',
          layer: { en: 'Storage · Relational DB', th: 'จัดเก็บข้อมูล · ฐานข้อมูล' },
          title: { en: 'SQL Database', th: 'ฐานข้อมูล SQL' },
          sub: { en: 'kW/kWh · Peak Demand · Shift Logs', th: 'เก็บ kW/kWh · Peak Demand · รายกะ' },
          tag: 'HISTORICAL LOGS',
          hardware: {
            en: 'Relational SQL Database on the Factory On-Premise Server with indexed timestamp & feeder energy tables.',
            th: 'ฐานข้อมูลเชิงสัมพันธ์ SQL บนเซิร์ฟเวอร์โรงงาน จัดทำดัชนีตามเวลาและตู้จ่ายไฟเพื่อสืบค้นย้อนหลังได้เร็ว'
          },
          protocol: {
            en: 'Local TCP SQL ingestion from Node-RED and aggregated SELECT queries for dashboard trendlines & reports.',
            th: 'รับการบันทึกจาก Node-RED ผ่าน TCP ภายในเครื่อง และรองรับคิวรีสรุปกราฟแนวโน้มและรายงานประจำกะ'
          },
          role: {
            en: 'Stores historical power consumption (kW/kWh), peak demand windows, and shift energy logs for cost & efficiency analysis.',
            th: 'เก็บประวัติการใช้ไฟฟ้า (kW/kWh) ค่า Peak Demand และบันทึกพลังงานรายกะสำหรับวิเคราะห์ต้นทุนและลดการใช้ไฟ'
          }
        },
        {
          id: 'energy-dash',
          x: 650, y: 86, w: 240, h: 106,
          tone: 'cyan',
          icon: 'dashboard',
          layer: { en: 'Intranet Visualization · UI', th: 'แดชบอร์ดภายในโรงงาน · UI' },
          title: { en: 'Node-RED Dashboard 2.0', th: 'Node-RED Dashboard 2.0' },
          sub: { en: '10.x.x.x:1880/dashboard', th: '10.x.x.x:1880/dashboard' },
          tag: 'INTRANET WEB',
          hardware: {
            en: 'Browser-based Node-RED Dashboard 2.0 served on the internal plant network with zero client software install.',
            th: 'แดชบอร์ดเว็บ Node-RED Dashboard 2.0 บนเครือข่ายภายในโรงงาน เปิดดูได้ทันทีผ่านเบราว์เซอร์ทุกเครื่อง'
          },
          protocol: {
            en: 'HTTP / WebSocket over Plant Intranet (`http://10.x.x.x:1880/dashboard`) combining live load & SQL history.',
            th: 'HTTP / WebSocket ผ่านเครือข่ายภายใน (`http://10.x.x.x:1880/dashboard`) แสดงทั้งค่าสดและประวัติย้อนหลัง'
          },
          role: {
            en: 'Gives engineers and management live visibility into plant kW load, daily kWh usage, peak demand, and Power Factor.',
            th: 'ช่วยให้วิศวกรและผู้บริหารติดตามโหลดไฟฟ้า kW รายวัน kWh ค่า Peak Demand และ Power Factor ได้ทันที'
          }
        }
      ]
    },

    'core-platform': {
      id: 'core-platform',
      code: 'BP-03',
      shortLabel: { en: '03 · Smart Factory Core', th: '03 · แพลตฟอร์มกลางโรงงาน' },
      title: {
        en: 'Multi-Department Smart Factory Core',
        th: 'แพลตฟอร์ม Smart Factory กลางเชื่อมหลายแผนก'
      },
      subtitle: {
        en: 'Server-first Rust Axum + Leptos WASM + PostgreSQL RLS architecture unifying 4M master data and department modules.',
        th: 'สถาปัตยกรรม Rust Axum + Leptos WASM + PostgreSQL RLS รวมศูนย์ข้อมูล 4M และกฎธุรกิจทุกแผนกไว้ที่เดียว'
      },
      contextBadge: {
        en: 'Unified Plant Digital Core · Rust + PostgreSQL RLS',
        th: 'แพลตฟอร์มกลางโรงงาน · Rust + PostgreSQL RLS'
      },
      stack: [
        'Rust / Axum API',
        'Leptos WASM',
        'PostgreSQL + RLS',
        '4M Master Schema',
        'Cost-Center RBAC',
        '3-Layer UI Tokens',
        '100vh Factory HMI'
      ],
      defaultNode: 'axum-api',
      zones: [
        { x: 16, y: 52, w: 248, h: 332, tone: 'cyan', label: { en: '01 · CLIENT & HMI TIER', th: '01 · หน้าจอผู้ใช้และ HMI' } },
        { x: 310, y: 52, w: 280, h: 332, tone: 'emerald', label: { en: '02 · RUST APPLICATION CORE', th: '02 · แกนแอปพลิเคชัน Rust' } },
        { x: 636, y: 52, w: 268, h: 332, tone: 'amber', label: { en: '03 · CANONICAL DATA TIER', th: '03 · ฐานข้อมูลกลาง 4M' } }
      ],
      edges: [
        {
          d: 'M 250 139 L 322 139',
          tone: 'cyan',
          pill: { x: 286, y: 116, w: 74, text: 'HTTPS API' }
        },
        {
          d: 'M 250 309 L 286 309 L 286 164 L 322 164',
          tone: 'emerald',
          pill: { x: 286, y: 236, w: 72, text: 'SSE LIVE' }
        },
        {
          d: 'M 450 192 L 450 252',
          tone: 'emerald',
          bidirectional: true,
          pill: { x: 450, y: 222, w: 108, text: 'RBAC CLAIMS' }
        },
        {
          d: 'M 576 139 L 648 139',
          tone: 'amber',
          pill: { x: 612, y: 116, w: 76, text: 'SQLx POOL' }
        },
        {
          d: 'M 576 309 L 612 309 L 612 164 L 648 164',
          tone: 'amber',
          pill: { x: 612, y: 236, w: 74, text: 'SET SCOPE' }
        },
        {
          d: 'M 770 192 L 770 252',
          tone: 'amber',
          pill: { x: 770, y: 222, w: 96, text: 'FK INTEGRITY' }
        }
      ],
      nodes: [
        {
          id: 'leptos-ui',
          x: 30, y: 86, w: 220, h: 106,
          tone: 'cyan',
          icon: 'web',
          layer: { en: 'Client Tier · Office Web', th: 'ฝั่งผู้ใช้ · เว็บสำนักงาน' },
          title: { en: 'Leptos WASM App', th: 'Leptos WASM Web App' },
          sub: { en: 'Light / Dark · 3-Layer Tokens', th: 'ธีมสว่าง/มืด · UI Token 3 ชั้น' },
          tag: 'SHARED TABLE UI',
          hardware: {
            en: 'Compiled Rust-to-WASM frontend running in standard desktop & tablet browsers with zero-hex CSS tokens.',
            th: 'เว็บแอป Rust คอมไพล์เป็น WASM รันบนเบราว์เซอร์สำนักงาน ใช้ระบบ UI Token 3 ชั้นไร้สี Hex'
          },
          protocol: {
            en: 'Typed JSON over HTTPS REST endpoints; zero business math or direct DB access in UI pages.',
            th: 'รับส่งข้อมูล JSON แบบมีชนิดข้อมูลผ่าน HTTPS REST โดยไม่มีสูตรธุรกิจหรือการต่อฐานข้อมูลตรงในหน้าเว็บ'
          },
          role: {
            en: 'Provides unified sticky DataTables, 35rem standard modals, and consistent 9-state controls across Production, Maintenance, Quality, and Store.',
            th: 'ให้บริการตาราง Sticky มาตรฐาน ป๊อปอัป 35rem และปุ่ม 9 สถานะเหมือนกันทุกแผนกทั้งผลิต ซ่อมบำรุง คุณภาพ และคลัง'
          }
        },
        {
          id: 'hmi-screen',
          x: 30, y: 254, w: 220, h: 110,
          tone: 'emerald',
          icon: 'screens',
          layer: { en: 'Client Tier · Shop Floor', th: 'ฝั่งผู้ใช้ · หน้างานผลิต' },
          title: { en: 'Factory HMI 100vh', th: 'Factory HMI 100vh' },
          sub: { en: 'Zero-Scroll Andon Display', th: 'จอ Andon คอนทราสต์สูงไร้สโครล' },
          tag: 'DATA-THEME=HMI',
          hardware: {
            en: '55-inch shop-floor Andon TVs and industrial touch terminals running full-screen kiosk mode.',
            th: 'จอ Andon ขนาด 55 นิ้วหน้าไลน์และจอสัมผัสอุตสาหกรรมที่เปิดเต็มจอแบบ Kiosk'
          },
          protocol: {
            en: 'Server-Sent Events (SSE) push stream with automatic reconnect and heartbeat monitoring.',
            th: 'รับข้อมูลสดผ่าน Server-Sent Events (SSE) พร้อมระบบเชื่อมต่อใหม่อัตโนมัติ'
          },
          role: {
            en: 'Renders high-contrast navy/teal telemetry locked to 100vh with oversized OK/NG/BYPASS and MODEL #XX badges.',
            th: 'แสดงข้อมูลคอนทราสต์สูงโทนกรมท่า/เขียวอมฟ้าพอดีหน้าจอ 100vh พร้อมป้าย OK/NG/BYPASS และ MODEL #XX ชัดเจน'
          }
        },
        {
          id: 'axum-api',
          x: 324, y: 86, w: 252, h: 106,
          tone: 'emerald',
          icon: 'server',
          layer: { en: 'Application Core · Rust', th: 'แกนแอปพลิเคชัน · Rust' },
          title: { en: 'Rust Axum API', th: 'Rust Axum API Server' },
          sub: { en: 'Server-First Domain Rules', th: 'รวมกฎธุรกิจไว้ที่เซิร์ฟเวอร์จุดเดียว' },
          tag: 'MODULAR BOUNDARY',
          hardware: {
            en: 'Single compiled Rust binary (Axum + Tokio + SQLx) deployed on plant application server with low memory footprint.',
            th: 'ไบนารี Rust เดี่ยว (Axum + Tokio + SQLx) รันบนเซิร์ฟเวอร์โรงงาน ใช้หน่วยความจำต่ำและตอบสนองระดับมิลลิวินาที'
          },
          protocol: {
            en: 'HTTPS REST + SSE outward; compile-time checked SQLx prepared queries inward.',
            th: 'ให้บริการ HTTPS REST + SSE สู่หน้าเว็บ และใช้ SQLx ตรวจสอบคำสั่ง SQL ตั้งแต่ตอนคอมไพล์'
          },
          role: {
            en: 'Owns all KPI formulas, status calculations, validation against canonical label lists, and strict module boundaries (modules never call each other).',
            th: 'เป็นจุดเดียวที่คำนวณ KPI สถานะ ตรวจสอบค่าจาก Master และแยกขอบเขตโมดูลชัดเจนไม่ให้เรียกข้ามกันยุ่งเหยิง'
          }
        },
        {
          id: 'rbac-guard',
          x: 324, y: 254, w: 252, h: 110,
          tone: 'emerald',
          icon: 'shield',
          layer: { en: 'Application Core · Security', th: 'แกนแอปพลิเคชัน · ความปลอดภัย' },
          title: { en: 'Cost-Center RBAC', th: 'ระบบสิทธิ์ Cost-Center RBAC' },
          sub: { en: 'Plant → Div → Sec Scoped', th: 'คุมสิทธิ์ตามโรงงาน → ฝ่าย → แผนก' },
          tag: 'ZERO TRUST',
          hardware: {
            en: 'Axum middleware extractor validating signed session/JWT claims on every incoming request.',
            th: 'มิดเดิลแวร์ตรวจสอบสิทธิ์ Session/JWT บน Axum ทุกครั้งก่อนเข้าถึงข้อมูล'
          },
          protocol: {
            en: 'Passes authenticated user & cost-center scope into PostgreSQL transaction session variables.',
            th: 'ส่งรหัสผู้ใช้และขอบเขต Cost Center เข้าสู่ตัวแปรเซสชันของ PostgreSQL ทุกทรานแซกชัน'
          },
          role: {
            en: 'Guarantees operators, supervisors, and engineers only view and mutate records belonging to their authorized cost centers.',
            th: 'รับรองว่าพนักงาน หัวหน้างาน และวิศวกรจะเห็นและแก้ไขได้เฉพาะข้อมูลใน Cost Center ที่ได้รับอนุญาตเท่านั้น'
          }
        },
        {
          id: 'pg-rls',
          x: 650, y: 86, w: 240, h: 106,
          tone: 'amber',
          icon: 'database',
          layer: { en: 'Canonical Data · Engine', th: 'ฐานข้อมูลกลาง · เอนจิน' },
          title: { en: 'PostgreSQL + RLS', th: 'PostgreSQL + RLS' },
          sub: { en: 'Row-Level Security Isolation', th: 'แยกสิทธิ์ข้อมูลระดับแถวใน DB' },
          tag: 'PG 16 · ACID',
          hardware: {
            en: 'On-premise PostgreSQL cluster with automated daily backups and point-in-time recovery.',
            th: 'คลัสเตอร์ PostgreSQL ภายในโรงงานพร้อมระบบสำรองข้อมูลรายวันและกู้คืนตามจุดเวลา'
          },
          protocol: {
            en: 'PostgreSQL wire protocol with Row-Level Security (RLS) policies enforced per query.',
            th: 'บังคับใช้นโยบาย Row-Level Security (RLS) ในระดับเอนจินฐานข้อมูลทุกคิวรี'
          },
          role: {
            en: 'Enforces department isolation even if an application query omits a WHERE filter—defense in depth for multi-department data.',
            th: 'ป้องกันการรั่วไหลของข้อมูลข้ามแผนกในระดับฐานข้อมูลโดยตรง แม้คิวรีฝั่งแอปพลิเคชันจะไม่ได้ใส่เงื่อนไขกรอง'
          }
        },
        {
          id: 'master-4m',
          x: 650, y: 254, w: 240, h: 110,
          tone: 'amber',
          icon: 'layers',
          layer: { en: 'Canonical Data · Schema', th: 'ฐานข้อมูลกลาง · สกีมา' },
          title: { en: '4M Master Schema', th: 'ฐานข้อมูลหลัก 4M' },
          sub: { en: 'Man · Machine · Material · Method', th: 'คน · เครื่องจักร · วัสดุ · วิธีการ' },
          tag: '1 TABLE / SUBJECT',
          hardware: {
            en: 'Normalized relational schema with strict foreign keys and one canonical table per manufacturing subject.',
            th: 'โครงสร้างตารางเชิงสัมพันธ์ที่กำหนดหนึ่งตารางหลักต่อหนึ่งหัวข้อพร้อม Foreign Key เข้มงวด'
          },
          protocol: {
            en: 'Shared read-only reference views for all plant modules; governed dropdowns validated by server.',
            th: 'แชร์ตารางอ้างอิงกลางให้ทุกโมดูลใช้งานร่วมกัน พร้อมตรวจความถูกต้องของค่าตัวเลือกที่เซิร์ฟเวอร์'
          },
          role: {
            en: 'Eliminates duplicate spreadsheets by giving OEE, Maintenance, Quality, and Store one authoritative 4M source of truth.',
            th: 'ขจัดไฟล์สเปรดชีตซ้ำซ้อน ทำให้ระบบ OEE ซ่อมบำรุง คุณภาพ และคลังใช้ข้อมูลหลัก 4M ชุดเดียวกันทั้งโรงงาน'
          }
        }
      ]
    },

    'consumable-control': {
      id: 'consumable-control',
      code: 'BP-04',
      shortLabel: { en: '04 · Consumable Control', th: '04 · ควบคุมวัสดุสิ้นเปลือง' },
      title: {
        en: 'Smart Consumable Inventory Control',
        th: 'ระบบควบคุมสต็อกวัสดุสิ้นเปลืองอัจฉริยะ'
      },
      subtitle: {
        en: '4M Material Master linked to department usage rules, automated Short/Risk/Normal/Over classification, and CSV bulk sync.',
        th: 'เชื่อมฐานข้อมูลวัสดุ 4M เข้ากับเกณฑ์การใช้รายแผนก เครื่องคำนวณสถานะ Short/Risk/Normal/Over อัตโนมัติ และซิงก์ CSV'
      },
      contextBadge: {
        en: '4M Inventory Governance · Automated Min/Max Engine',
        th: 'ธรรมาภิบาลคลังวัสดุ 4M · เครื่องคำนวณ Min/Max อัตโนมัติ'
      },
      stack: [
        '4M Material Master',
        'Dept Usage Rules',
        'Short / Risk / Normal / Over Engine',
        'CSV Bulk Sync',
        'PostgreSQL',
        'Movement Audit Log',
        'Min/Max Alerts'
      ],
      defaultNode: 'status-engine',
      zones: [
        { x: 16, y: 52, w: 248, h: 332, tone: 'cyan', label: { en: '01 · 4M MASTER & SYNC', th: '01 · ฐานข้อมูล 4M และซิงก์' } },
        { x: 310, y: 52, w: 280, h: 332, tone: 'amber', label: { en: '02 · SERVER RULE ENGINE', th: '02 · เอนจินคำนวณฝั่งเซิร์ฟเวอร์' } },
        { x: 636, y: 52, w: 268, h: 332, tone: 'emerald', label: { en: '03 · STORE OPS & AUDIT', th: '03 · งานคลังและตรวจสอบย้อนหลัง' } }
      ],
      edges: [
        {
          d: 'M 250 139 L 322 139',
          tone: 'cyan',
          pill: { x: 286, y: 116, w: 76, text: '4M LINK' }
        },
        {
          d: 'M 250 309 L 322 309',
          tone: 'cyan',
          pill: { x: 286, y: 286, w: 78, text: 'CSV SYNC' }
        },
        {
          d: 'M 450 192 L 450 252',
          tone: 'amber',
          pill: { x: 450, y: 222, w: 108, text: 'MIN / MAX EVAL' }
        },
        {
          d: 'M 576 286 L 612 286 L 612 139 L 648 139',
          tone: 'emerald',
          pill: { x: 612, y: 212, w: 76, text: 'ALERTS' }
        },
        {
          d: 'M 576 318 L 648 318',
          tone: 'emerald',
          pill: { x: 612, y: 340, w: 76, text: 'TX AUDIT' }
        },
        {
          d: 'M 770 192 L 770 252',
          tone: 'emerald',
          pill: { x: 770, y: 222, w: 108, text: 'ISSUE / RECV' }
        }
      ],
      nodes: [
        {
          id: 'material-master',
          x: 30, y: 86, w: 220, h: 106,
          tone: 'cyan',
          icon: 'layers',
          layer: { en: 'Master Tier · 4M', th: 'ข้อมูลหลัก · 4M' },
          title: { en: '4M Material Master', th: 'ทะเบียนวัสดุหลัก 4M' },
          sub: { en: 'Item Codes · Unit · Machine Link', th: 'รหัสวัสดุ · หน่วยนับ · ผูกเครื่องจักร' },
          tag: 'GOVERNED LISTS',
          hardware: {
            en: 'Canonical material registry linked directly to plant machines, dies, and jigs with standardized dropdown categories.',
            th: 'ทะเบียนวัสดุกลางที่เชื่อมกับเครื่องจักร แม่พิมพ์ และจิ๊ก พร้อมตัวเลือกหมวดหมู่และหน่วยนับมาตรฐาน'
          },
          protocol: {
            en: 'Server-validated dropdown enums (category, unit, cost center) preventing free-text typos.',
            th: 'ตรวจสอบค่าตัวเลือกมาตรฐานที่เซิร์ฟเวอร์ (หมวดหมู่ หน่วยนับ Cost Center) ป้องกันการพิมพ์ผิด'
          },
          role: {
            en: 'Ensures every consumable (lubricants, punches, gloves, inserts) has one clean SKU mapped to its consuming lines.',
            th: 'ทำให้วัสดุสิ้นเปลืองทุกชิ้น (น้ำมัน พันช์ ถุงมือ เม็ดมีด) มีรหัสเดียวที่ผูกกับไลน์ผลิตที่ใช้งานจริง'
          }
        },
        {
          id: 'csv-sync',
          x: 30, y: 254, w: 220, h: 110,
          tone: 'cyan',
          icon: 'csv',
          layer: { en: 'Sync Tier · Batch', th: 'ซิงก์ข้อมูล · ชุดข้อมูล' },
          title: { en: 'CSV Bulk Sync', th: 'ระบบนำเข้า/ส่งออก CSV' },
          sub: { en: 'Validated Batch Import & Export', th: 'ตรวจสกีมาก่อนอัปเดตสต็อกเป็นชุด' },
          tag: 'ATOMIC UPSERT',
          hardware: {
            en: 'Server-side CSV parser & validator supporting UTF-8 BOM for seamless Thai/English Excel workflows.',
            th: 'ตัวแปลงและตรวจสอบไฟล์ CSV ฝั่งเซิร์ฟเวอร์ รองรับ UTF-8 BOM เปิดใน Excel ภาษาไทย/อังกฤษไม่เพี้ยน'
          },
          protocol: {
            en: 'Multipart upload → dry-run schema validation → single atomic SQL transaction commit.',
            th: 'อัปโหลดไฟล์ → ตรวจสอบความถูกต้องทุกแถว → บันทึกแบบ Atomic Transaction ทั้งชุดหรือยกเลิกหากพบข้อผิดพลาด'
          },
          role: {
            en: 'Accelerates monthly stocktaking reconciliation and ERP/purchasing catalog updates without manual row-by-row entry.',
            th: 'เร่งความเร็วการกระทบยอดสต็อกประจำเดือนและอัปเดตฐานข้อมูลจัดซื้อโดยไม่ต้องคีย์ทีละรายการ'
          }
        },
        {
          id: 'usage-rules',
          x: 324, y: 86, w: 252, h: 106,
          tone: 'amber',
          icon: 'rules',
          layer: { en: 'Rule Engine · Policy', th: 'เอนจินกฎเกณฑ์ · นโยบาย' },
          title: { en: 'Dept Usage Rules', th: 'เกณฑ์การใช้รายแผนก' },
          sub: { en: 'Min · Safety · Max Thresholds', th: 'กำหนดค่า Min · Safety · Max' },
          tag: 'COST CENTER',
          hardware: {
            en: 'Department-scoped threshold table storing Min, Reorder Point, Max, and lead-time buffers per SKU.',
            th: 'ตารางเกณฑ์สต็อกแยกตามแผนก เก็บค่า Min จุดสั่งซื้อ ค่า Max และระยะเวลารอสินค้าต่อรายการ'
          },
          protocol: {
            en: 'Managed by authorized Store & Production supervisors via standard 35rem edit modal.',
            th: 'ปรับตั้งค่าได้เฉพาะหัวหน้าคลังและฝ่ายผลิตที่ได้รับสิทธิ์ผ่านหน้าต่างแก้ไขมาตรฐาน 35rem'
          },
          role: {
            en: 'Translates line run-rates and supplier lead times into clear quantitative guardrails per department.',
            th: 'แปลงอัตราการใช้จริงของไลน์ผลิตและระยะเวลาส่งของซัพพลายเออร์เป็นเกณฑ์ตัวเลขที่ชัดเจนรายแผนก'
          }
        },
        {
          id: 'status-engine',
          x: 324, y: 254, w: 252, h: 110,
          tone: 'amber',
          icon: 'engine',
          layer: { en: 'Rule Engine · Compute', th: 'เอนจินกฎเกณฑ์ · คำนวณ' },
          title: { en: 'Automated Status Engine', th: 'เครื่องคำนวณสถานะอัตโนมัติ' },
          sub: { en: 'Short · Risk · Normal · Over', th: 'จัดกลุ่ม Short · Risk · Normal · Over' },
          tag: 'SERVER-ONLY MATH',
          hardware: {
            en: 'Deterministic server-side classifier evaluating On-Hand Qty against Min, Risk buffer, and Max thresholds.',
            th: 'ฟังก์ชันจำแนกสถานะฝั่งเซิร์ฟเวอร์ที่เทียบยอดคงเหลือกับเกณฑ์ Min, Risk และ Max แบบแม่นยำ'
          },
          protocol: {
            en: 'Recomputed automatically on every issue, receive, adjustment, or CSV bulk sync.',
            th: 'คำนวณใหม่อัตโนมัติทุกครั้งที่มีการเบิก รับเข้า ปรับยอด หรือนำเข้า CSV'
          },
          role: {
            en: 'Flags Short (below Min), Risk (approaching Min), Normal (healthy), and Over (excess stock) with zero client-side formula drift.',
            th: 'แยกสถานะ Short (ต่ำกว่า Min), Risk (ใกล้ถึงจุดสั่งซื้อ), Normal (ปกติ) และ Over (สต็อกเกิน) โดยไม่ให้สูตรคลาดเคลื่อน'
          }
        },
        {
          id: 'alert-console',
          x: 650, y: 86, w: 240, h: 106,
          tone: 'emerald',
          icon: 'dashboard',
          layer: { en: 'Store Ops · Action', th: 'งานคลัง · แจ้งเตือน' },
          title: { en: 'Replenishment Alerts', th: 'คิวแจ้งเตือนเติมสต็อก' },
          sub: { en: 'Short & Risk Priority Queue', th: 'จัดลำดับรายการ Short & Risk' },
          tag: 'ZERO STOCKOUT',
          hardware: {
            en: 'Filterable Store dashboard highlighting critical Short and Risk items for daily PR/replenishment.',
            th: 'หน้าจอคลังวัสดุที่กรองและเน้นรายการ Short และ Risk เพื่อออกใบขอซื้อและเติมหน้าไลน์ทุกวัน'
          },
          protocol: {
            en: 'One-click CSV export of replenishment list for purchasing & supplier coordination.',
            th: 'ส่งออกรายการสั่งซื้อเป็นไฟล์ CSV ได้ในคลิกเดียวเพื่อส่งต่อฝ่ายจัดซื้อ'
          },
          role: {
            en: 'Prevents unexpected line-side consumable stoppages while trimming slow-moving excess inventory.',
            th: 'ป้องกันไลน์ผลิตหยุดเพราะวัสดุสิ้นเปลืองขาดมือ พร้อมช่วยลดต้นทุนสต็อกค้างคลังส่วนเกิน'
          }
        },
        {
          id: 'audit-log',
          x: 650, y: 254, w: 240, h: 110,
          tone: 'emerald',
          icon: 'shield',
          layer: { en: 'Store Ops · Governance', th: 'งานคลัง · ตรวจสอบ' },
          title: { en: 'Movement Audit Log', th: 'ประวัติเคลื่อนไหวตรวจสอบได้' },
          sub: { en: 'Operator · Shift · Cost Center', th: 'ผู้ทำรายการ · กะ · Cost Center' },
          tag: 'IMMUTABLE LEDGER',
          hardware: {
            en: 'Append-only PostgreSQL movement ledger recording every stock delta with timestamp and actor ID.',
            th: 'ตารางประวัติแบบบันทึกเพิ่มอย่างเดียว (Append-Only) เก็บทุกความเคลื่อนไหวพร้อมเวลาและรหัสผู้ใช้งาน'
          },
          protocol: {
            en: 'Transactional write paired with stock balance update; supports Thai Buddhist date formatting.',
            th: 'บันทึกพร้อมการตัดสต็อกในทรานแซกชันเดียวกัน พร้อมแสดงผลวันที่รูปแบบมาตรฐานไทยและสากล'
          },
          role: {
            en: 'Delivers complete IATF/audit traceability from central store receipt down to line-side consumption.',
            th: 'สร้างความโปร่งใสตรวจสอบย้อนกลับได้ครบวงจรตั้งแต่รับเข้าคลังกลางจนถึงการเบิกใช้หน้าไลน์'
          }
        }
      ]
    }
  };

  const PROJECT_ALIASES = {
    'assembly-oee': 'assembly-oee',
    oee: 'assembly-oee',
    'real-time-oee': 'assembly-oee',
    'smart-energy': 'smart-energy',
    energy: 'smart-energy',
    'energy-monitoring': 'smart-energy',
    'smart-energy-monitoring': 'smart-energy',
    'core-platform': 'core-platform',
    core: 'core-platform',
    'smart-factory-core': 'core-platform',
    'consumable-control': 'consumable-control',
    consumable: 'consumable-control',
    inventory: 'consumable-control'
  };

  const BLUEPRINT_ORDER = ['assembly-oee', 'smart-energy', 'core-platform', 'consumable-control'];

  /* ------------------------------------------------------------------------
     STATE & UTILITIES
     ------------------------------------------------------------------------ */
  let state = {
    isOpen: false,
    projectId: 'assembly-oee',
    selectedNodeId: null,
    lastFocused: null,
    langObserver: null
  };

  function getLang() {
    const docLang = (document.documentElement.lang || '').toLowerCase();
    if (docLang.startsWith('th')) return 'th';
    if (docLang.startsWith('en')) return 'en';
    try {
      const stored = window.localStorage.getItem('sf_lang') || window.localStorage.getItem('sf_portfolio_lang') || '';
      if (stored.toLowerCase().startsWith('th')) return 'th';
    } catch (_) {
      /* ignore storage access errors */
    }
    return 'en';
  }

  function t(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolveProjectId(projectId) {
    const key = String(projectId || '').trim().toLowerCase();
    return PROJECT_ALIASES[key] || 'assembly-oee';
  }

  /* ------------------------------------------------------------------------
     STYLES (ZERO HARDCODED HEX — USES 3-LAYER TOKENS FROM style.css)
     ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.sfbp-backdrop {',
      '  position: fixed; inset: 0; z-index: 1200;',
      '  display: flex; align-items: center; justify-content: center;',
      '  padding: clamp(0.75rem, 2.5vw, 1.75rem);',
      '  background-color: var(--c-backdrop);',
      '  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);',
      '  opacity: 0; pointer-events: none; transition: opacity var(--pop-dur, 0.18s) var(--ease-effects, ease);',
      '}',
      '.sfbp-backdrop[hidden] { display: none !important; }',
      '.sfbp-backdrop.is-open { opacity: 1; pointer-events: auto; }',

      '.sfbp-dialog {',
      '  position: relative; width: 100%; max-width: 72rem; max-height: 94vh;',
      '  display: flex; flex-direction: column;',
      '  background-color: var(--c-panel); color: var(--c-fg);',
      '  border: 1px solid var(--c-line-strong);',
      '  border-radius: var(--r-modal, 1.15rem);',
      '  box-shadow: var(--shadow-modal);',
      '  overflow: hidden;',
      '  transform: translateY(10px) scale(0.985);',
      '  transition: transform var(--pop-dur, 0.2s) var(--ease-effects, ease);',
      '}',
      '.sfbp-backdrop.is-open .sfbp-dialog { transform: translateY(0) scale(1); }',

      '.sfbp-head {',
      '  display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;',
      '  padding: 1.1rem 1.35rem 0.9rem;',
      '  background-color: var(--c-panel);',
      '  border-bottom: 1px solid var(--c-line);',
      '}',
      '.sfbp-head-main { min-width: 0; flex: 1; }',
      '.sfbp-head-top { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem; }',
      '.sfbp-code {',
      '  display: inline-flex; align-items: center; padding: 0.16rem 0.5rem;',
      '  border-radius: var(--r-pill, 999px);',
      '  font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700;',
      '  background-color: var(--c-pick); color: var(--c-brand);',
      '  border: 1px solid var(--c-ok-border);',
      '}',
      '.sfbp-context-badge {',
      '  display: inline-flex; align-items: center; gap: 0.35rem;',
      '  padding: 0.16rem 0.62rem; border-radius: var(--r-pill, 999px);',
      '  font-size: 0.72rem; font-weight: 600;',
      '  background-color: var(--c-info-bg); color: var(--c-info);',
      '  border: 1px solid var(--c-info-border);',
      '}',
      '.sfbp-title {',
      '  margin: 0; font-size: clamp(1.05rem, 1.8vw, 1.3rem); font-weight: 800;',
      '  line-height: 1.25; letter-spacing: -0.02em; color: var(--c-fg);',
      '}',
      '.sfbp-sub { margin: 0.25rem 0 0; font-size: 0.84rem; line-height: 1.5; color: var(--c-fg-2); }',

      '.sfbp-close {',
      '  flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;',
      '  width: 2.1rem; height: 2.1rem; border-radius: var(--r-pill, 999px);',
      '  border: 1px solid var(--c-line-strong); background-color: var(--c-panel-2);',
      '  color: var(--c-fg); cursor: pointer;',
      '  transition: background-color var(--motion-fast, 0.18s) ease, border-color var(--motion-fast, 0.18s) ease;',
      '}',
      '.sfbp-close:hover { background-color: var(--c-hover); border-color: var(--c-brand); color: var(--c-brand); }',
      '.sfbp-close:focus-visible { outline: none; box-shadow: var(--focus-ring-shadow); }',

      '.sfbp-switcher {',
      '  display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;',
      '  padding: 0.55rem 1.35rem;',
      '  background-color: var(--c-panel-2);',
      '  border-bottom: 1px solid var(--c-line);',
      '}',
      '.sfbp-switch-btn {',
      '  height: 1.85rem; padding: 0 0.75rem; border-radius: var(--r-pill, 999px);',
      '  border: 1px solid var(--c-line-strong); background-color: var(--c-panel);',
      '  color: var(--c-fg-2); font-size: 0.75rem; font-weight: 600; cursor: pointer;',
      '  white-space: nowrap;',
      '  transition: background-color var(--motion-fast, 0.18s) ease, color var(--motion-fast, 0.18s) ease, border-color var(--motion-fast, 0.18s) ease;',
      '}',
      '.sfbp-switch-btn:hover { background-color: var(--c-hover); color: var(--c-fg); }',
      '.sfbp-switch-btn[aria-pressed="true"] {',
      '  background-color: var(--c-brand); border-color: var(--c-brand); color: var(--c-brand-ink);',
      '}',
      '.sfbp-switch-btn:focus-visible { outline: none; box-shadow: var(--focus-ring-shadow); }',

      '.sfbp-body { overflow-y: auto; padding: 0.95rem 1.35rem 1.2rem; display: flex; flex-direction: column; gap: 0.85rem; flex: 1 1 auto; min-height: 0; }',
      '.sfbp-body > * { flex: 0 0 auto; }',

      '.sfbp-canvas-wrap {',
      '  position: relative; width: 100%; overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch;',
      '  border-radius: var(--r-3, 0.85rem);',
      '  background-color: var(--p-navy-950);',
      '  border: 1px solid color-mix(in srgb, var(--p-teal-400) 35%, var(--p-navy-700));',
      '  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--p-navy-100) 6%, transparent), var(--elev-2);',
      '}',
      '.sfbp-svg { display: block; width: 100%; min-width: 680px; height: auto; user-select: none; }',

      '.sfbp-flow-line { stroke-dasharray: 6 6; animation: sfbpFlow 2.2s linear infinite; }',
      '@keyframes sfbpFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }',
      '@media (prefers-reduced-motion: reduce) { .sfbp-flow-line { animation: none; } }',

      '.sfbp-node { cursor: pointer; outline: none; }',
      '.sfbp-node-box { transition: fill 0.18s ease, stroke 0.18s ease, stroke-width 0.18s ease, filter 0.18s ease; }',
      '.sfbp-node:hover .sfbp-node-box { fill: var(--p-navy-800); }',
      '.sfbp-node:focus-visible .sfbp-node-ring { opacity: 1; }',
      '.sfbp-node.is-selected .sfbp-node-box { fill: var(--p-navy-800); stroke-width: 2.2; }',
      '.sfbp-node.is-selected .sfbp-node-ring { opacity: 1; }',

      '.sfbp-hint {',
      '  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;',
      '  font-size: 0.74rem; color: var(--c-muted);',
      '}',
      '.sfbp-hint-left { display: inline-flex; align-items: center; gap: 0.4rem; }',
      '.sfbp-hint-dot { width: 0.45rem; height: 0.45rem; border-radius: 50%; background-color: var(--c-ok); flex-shrink: 0; }',

      '.sfbp-inspector {',
      '  border-radius: var(--r-3, 0.85rem);',
      '  background-color: var(--c-panel-2);',
      '  border: 1px solid var(--c-line-strong);',
      '  padding: 0.9rem 1.05rem;',
      '  display: flex; flex-direction: column; gap: 0.75rem;',
      '}',
      '.sfbp-insp-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; }',
      '.sfbp-insp-title-wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }',
      '.sfbp-insp-title { font-size: 0.98rem; font-weight: 700; color: var(--c-fg); }',
      '.sfbp-insp-layer {',
      '  padding: 0.14rem 0.55rem; border-radius: var(--r-pill, 999px);',
      '  font-family: var(--font-mono); font-size: 0.68rem; font-weight: 600;',
      '  background-color: var(--c-pick); color: var(--c-brand);',
      '  border: 1px solid var(--c-ok-border);',
      '}',
      '.sfbp-insp-tag {',
      '  padding: 0.14rem 0.5rem; border-radius: var(--r-pill, 999px);',
      '  font-family: var(--font-mono); font-size: 0.66rem; font-weight: 700;',
      '  background-color: var(--c-panel); color: var(--c-muted);',
      '  border: 1px solid var(--c-line);',
      '}',

      '.sfbp-insp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; }',
      '.sfbp-insp-card {',
      '  background-color: var(--c-panel); border: 1px solid var(--c-line);',
      '  border-radius: var(--r-2, 0.55rem); padding: 0.65rem 0.78rem;',
      '}',
      '.sfbp-insp-label {',
      '  font-family: var(--font-mono); font-size: 0.67rem; font-weight: 700;',
      '  text-transform: uppercase; letter-spacing: 0.06em; color: var(--c-brand);',
      '  margin-bottom: 0.28rem;',
      '}',
      '.sfbp-insp-val { font-size: 0.81rem; line-height: 1.5; color: var(--c-fg-2); }',

      '.sfbp-stack-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; padding-top: 0.2rem; }',
      '.sfbp-stack-label {',
      '  font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700;',
      '  text-transform: uppercase; letter-spacing: 0.06em; color: var(--c-muted);',
      '  margin-right: 0.3rem;',
      '}',
      '.sfbp-pill {',
      '  display: inline-flex; align-items: center; padding: 0.2rem 0.58rem;',
      '  border-radius: var(--r-pill, 999px);',
      '  font-family: var(--font-mono); font-size: 0.7rem; font-weight: 600;',
      '  background-color: var(--c-panel-2); color: var(--c-fg);',
      '  border: 1px solid var(--c-line-strong);',
      '}',

      '@media (max-width: 820px) {',
      '  .sfbp-insp-grid { grid-template-columns: 1fr; }',
      '}',
      '@media (max-width: 640px) {',
      '  .sfbp-backdrop { align-items: flex-end; padding: 0; }',
      '  .sfbp-dialog {',
      '    max-width: 100%; max-height: 94vh;',
      '    border-radius: var(--r-modal, 1.15rem) var(--r-modal, 1.15rem) 0 0;',
      '    border-bottom: none;',
      '  }',
      '  .sfbp-head { padding: 0.95rem 1rem 0.8rem; }',
      '  .sfbp-switcher { padding: 0.5rem 1rem; }',
      '  .sfbp-body { padding: 0.85rem 1rem 1.1rem; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* ------------------------------------------------------------------------
     VECTOR HARDWARE & SOFTWARE ICONS (24x24 local coordinate space)
     ------------------------------------------------------------------------ */
  function toneColor(tone) {
    if (tone === 'amber') return 'var(--p-amber-400)';
    if (tone === 'cyan') return 'var(--p-blue-450)';
    return 'var(--p-mint-400)';
  }

  function renderNodeIcon(iconName, tone) {
    const stroke = toneColor(tone);
    switch (iconName) {
      case 'plc-line':
        return (
          '<rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<line x1="8" y1="4" x2="8" y2="20" stroke="' + stroke + '" stroke-width="1.2" opacity="0.6"/>' +
          '<line x1="14" y1="4" x2="14" y2="20" stroke="' + stroke + '" stroke-width="1.2" opacity="0.6"/>' +
          '<circle cx="5.5" cy="9" r="1.2" fill="' + stroke + '"/>' +
          '<circle cx="11" cy="9" r="1.2" fill="' + stroke + '"/>' +
          '<circle cx="17" cy="9" r="1.2" fill="var(--p-ok-500)"/>' +
          '<path d="M 10 15 L 18 15" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>'
        );
      case 'fx5u':
        return (
          '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<rect x="5.5" y="7.5" width="6" height="5" rx="1" fill="' + stroke + '" opacity="0.28" stroke="' + stroke + '" stroke-width="1"/>' +
          '<circle cx="15" cy="8.5" r="1.1" fill="var(--p-ok-500)"/>' +
          '<circle cx="18.2" cy="8.5" r="1.1" fill="' + stroke + '"/>' +
          '<circle cx="15" cy="11.8" r="1.1" fill="var(--p-amber-400)"/>' +
          '<path d="M 5.5 16 L 18.5 16" stroke="' + stroke + '" stroke-width="1.4" stroke-dasharray="2 2"/>'
        );
      case 'nodered':
        return (
          '<rect x="3" y="5" width="7" height="5.5" rx="1.5" fill="' + stroke + '" opacity="0.24" stroke="' + stroke + '" stroke-width="1.4"/>' +
          '<rect x="14" y="13.5" width="7" height="5.5" rx="1.5" fill="' + stroke + '" opacity="0.24" stroke="' + stroke + '" stroke-width="1.4"/>' +
          '<path d="M 10 7.75 C 13 7.75, 11 16.25, 14 16.25" fill="none" stroke="' + stroke + '" stroke-width="1.7"/>' +
          '<circle cx="10" cy="7.75" r="1.4" fill="' + stroke + '"/>' +
          '<circle cx="14" cy="16.25" r="1.4" fill="' + stroke + '"/>'
        );
      case 'database':
        return (
          '<ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" fill="' + stroke + '" opacity="0.2" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<path d="M 4.5 6.5 L 4.5 17.5 C 4.5 19.1 7.9 20.3 12 20.3 C 16.1 20.3 19.5 19.1 19.5 17.5 L 19.5 6.5" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<path d="M 4.5 12 C 4.5 13.6 7.9 14.8 12 14.8 C 16.1 14.8 19.5 13.6 19.5 12" fill="none" stroke="' + stroke + '" stroke-width="1.3" opacity="0.75"/>'
        );
      case 'dashboard':
        return (
          '<rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<path d="M 6.5 15 L 10 11 L 13 13.5 L 17.5 8.5" fill="none" stroke="' + stroke + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="17.5" cy="8.5" r="1.4" fill="' + stroke + '"/>'
        );
      case 'web':
        return (
          '<rect x="3" y="4.5" width="18" height="15" rx="2.5" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<line x1="3" y1="8.8" x2="21" y2="8.8" stroke="' + stroke + '" stroke-width="1.2" opacity="0.7"/>' +
          '<circle cx="6" cy="6.6" r="0.9" fill="' + stroke + '"/>' +
          '<circle cx="8.8" cy="6.6" r="0.9" fill="' + stroke + '"/>' +
          '<rect x="6" y="11.5" width="5" height="5" rx="1" fill="' + stroke + '" opacity="0.28"/>' +
          '<line x1="13" y1="12.5" x2="18" y2="12.5" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>' +
          '<line x1="13" y1="15.5" x2="17" y2="15.5" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>'
        );
      case 'screens':
        return (
          '<rect x="2.5" y="4.5" width="13.5" height="10" rx="1.8" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<line x1="6.5" y1="17.5" x2="12" y2="17.5" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>' +
          '<line x1="9.2" y1="14.5" x2="9.2" y2="17.5" stroke="' + stroke + '" stroke-width="1.4"/>' +
          '<rect x="14.5" y="9.5" width="7" height="10" rx="1.5" fill="var(--p-navy-900)" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<circle cx="18" cy="17.2" r="0.8" fill="' + stroke + '"/>'
        );
      case 'server':
        return (
          '<rect x="3.5" y="4" width="17" height="6.5" rx="2" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<rect x="3.5" y="13.5" width="17" height="6.5" rx="2" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<circle cx="7" cy="7.25" r="1.1" fill="var(--p-ok-500)"/>' +
          '<circle cx="7" cy="16.75" r="1.1" fill="' + stroke + '"/>' +
          '<line x1="11" y1="7.25" x2="17.5" y2="7.25" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>' +
          '<line x1="11" y1="16.75" x2="17.5" y2="16.75" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>'
        );
      case 'shield':
        return (
          '<path d="M 12 3.2 L 19 6.2 L 19 11.8 C 19 16.2 15.9 19.4 12 20.8 C 8.1 19.4 5 16.2 5 11.8 L 5 6.2 Z" fill="' + stroke + '" opacity="0.16" stroke="' + stroke + '" stroke-width="1.6" stroke-linejoin="round"/>' +
          '<path d="M 9 12 L 11.2 14.2 L 15.4 9.8" fill="none" stroke="' + stroke + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'
        );
      case 'layers':
        return (
          '<polygon points="12,4 20,8.2 12,12.4 4,8.2" fill="' + stroke + '" opacity="0.22" stroke="' + stroke + '" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<polyline points="4,12.2 12,16.4 20,12.2" fill="none" stroke="' + stroke + '" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<polyline points="4,16.2 12,20.4 20,16.2" fill="none" stroke="' + stroke + '" stroke-width="1.5" stroke-linejoin="round"/>'
        );
      case 'csv':
        return (
          '<path d="M 6 3.5 L 14.5 3.5 L 18.5 7.5 L 18.5 20.5 L 6 20.5 Z" fill="none" stroke="' + stroke + '" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<polyline points="14.5,3.5 14.5,7.5 18.5,7.5" fill="none" stroke="' + stroke + '" stroke-width="1.4"/>' +
          '<line x1="9" y1="12" x2="15.5" y2="12" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>' +
          '<line x1="9" y1="15.5" x2="15.5" y2="15.5" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>'
        );
      case 'rules':
        return (
          '<line x1="4" y1="7" x2="20" y2="7" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>' +
          '<line x1="4" y1="12" x2="20" y2="12" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>' +
          '<line x1="4" y1="17" x2="20" y2="17" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>' +
          '<circle cx="9" cy="7" r="2.2" fill="var(--p-navy-900)" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<circle cx="15.5" cy="12" r="2.2" fill="var(--p-navy-900)" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<circle cx="10.5" cy="17" r="2.2" fill="var(--p-navy-900)" stroke="' + stroke + '" stroke-width="1.6"/>'
        );
      case 'meter':
        return (
          '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5" fill="none" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<rect x="6.5" y="6.2" width="11" height="4.8" rx="1" fill="' + stroke + '" opacity="0.22" stroke="' + stroke + '" stroke-width="1.1"/>' +
          '<path d="M 12.8 12.5 L 9.8 16.2 L 12.2 16.2 L 11.2 19 L 14.4 15.2 L 12 15.2 Z" fill="' + stroke + '"/>'
        );
      case 'wifi-gw':
        return (
          '<path d="M 6.2 9.8 C 9.4 6.8, 14.6 6.8, 17.8 9.8" fill="none" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M 8.8 12.2 C 10.6 10.6, 13.4 10.6, 15.2 12.2" fill="none" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>' +
          '<rect x="4" y="14.5" width="16" height="5.5" rx="1.8" fill="' + stroke + '" opacity="0.18" stroke="' + stroke + '" stroke-width="1.5"/>' +
          '<circle cx="8" cy="17.25" r="1.1" fill="var(--p-ok-500)"/>' +
          '<line x1="11.5" y1="17.25" x2="17" y2="17.25" stroke="' + stroke + '" stroke-width="1.4" stroke-linecap="round"/>'
        );
      case 'engine':
      default:
        return (
          '<circle cx="12" cy="12" r="4" fill="' + stroke + '" opacity="0.22" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<path d="M 12 4 L 12 6.5 M 12 17.5 L 12 20 M 4 12 L 6.5 12 M 17.5 12 L 20 12 M 6.3 6.3 L 8.1 8.1 M 15.9 15.9 L 17.7 17.7 M 17.7 6.3 L 15.9 8.1 M 8.1 15.9 L 6.3 17.7" stroke="' + stroke + '" stroke-width="1.6" stroke-linecap="round"/>'
        );
    }
  }

  /* ------------------------------------------------------------------------
     SVG TECHNICAL ARCHITECTURE INFOGRAPHIC BUILDER
     ------------------------------------------------------------------------ */
  function buildBlueprintSvg(bp, lang, selectedNodeId) {
    const zonesHtml = bp.zones.map(function (z) {
      const accent = toneColor(z.tone);
      return [
        '<g class="sfbp-zone">',
        '  <rect x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '" rx="12"',
        '        fill="color-mix(in srgb, var(--p-navy-900) 76%, transparent)"',
        '        stroke="color-mix(in srgb, ' + accent + ' 38%, var(--p-navy-700))" stroke-width="1.15" stroke-dasharray="5 4"/>',
        '  <rect x="' + (z.x + 12) + '" y="' + (z.y + 10) + '" width="6" height="6" rx="3" fill="' + accent + '"/>',
        '  <text x="' + (z.x + 24) + '" y="' + (z.y + 16.5) + '" font-family="var(--font-mono)" font-size="9.5" font-weight="700" letter-spacing="0.6" fill="' + accent + '">' + escapeHtml(t(z.label, lang)) + '</text>',
        '</g>'
      ].join('\n');
    }).join('\n');

    const edgesHtml = bp.edges.map(function (e) {
      const accent = toneColor(e.tone);
      const markerEnd = 'url(#sfbp-arrow-' + e.tone + ')';
      const markerStart = e.bidirectional ? ' marker-start="url(#sfbp-arrow-start-' + e.tone + ')"' : '';
      let pillHtml = '';
      if (e.pill) {
        const px = e.pill.x - e.pill.w / 2;
        const py = e.pill.y - 10;
        pillHtml = [
          '<g class="sfbp-edge-pill">',
          '  <rect x="' + px + '" y="' + py + '" width="' + e.pill.w + '" height="20" rx="10"',
          '        fill="var(--p-navy-950)" stroke="color-mix(in srgb, ' + accent + ' 65%, var(--p-navy-700))" stroke-width="1"/>',
          '  <text x="' + e.pill.x + '" y="' + (e.pill.y + 3.5) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="' + accent + '">' + escapeHtml(e.pill.text) + '</text>',
          '</g>'
        ].join('\n');
      }
      return [
        '<g class="sfbp-edge">',
        '  <path d="' + e.d + '" fill="none" stroke="var(--p-navy-700)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
        '  <path class="sfbp-flow-line" d="' + e.d + '" fill="none" stroke="' + accent + '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" marker-end="' + markerEnd + '"' + markerStart + '/>',
        pillHtml,
        '</g>'
      ].join('\n');
    }).join('\n');

    const nodesHtml = bp.nodes.map(function (n) {
      const accent = toneColor(n.tone);
      const isSelected = n.id === selectedNodeId;
      const titleText = t(n.title, lang);
      const subText = t(n.sub, lang);
      const ariaLabel = titleText + ' — ' + subText;
      const tagW = Math.min(n.w - 24, Math.max(76, n.tag.length * 6.2 + 18));

      return [
        '<g class="sfbp-node' + (isSelected ? ' is-selected' : '') + '"',
        '   data-node-id="' + escapeHtml(n.id) + '"',
        '   role="button" tabindex="0"',
        '   aria-pressed="' + (isSelected ? 'true' : 'false') + '"',
        '   aria-label="' + escapeHtml(ariaLabel) + '"',
        '   transform="translate(' + n.x + ', ' + n.y + ')">',
        '  <rect class="sfbp-node-ring" x="-4" y="-4" width="' + (n.w + 8) + '" height="' + (n.h + 8) + '" rx="13"',
        '        fill="none" stroke="' + accent + '" stroke-width="1.8" opacity="0" filter="url(#sfbp-glow)"/>',
        '  <rect class="sfbp-node-box" x="0" y="0" width="' + n.w + '" height="' + n.h + '" rx="10"',
        '        fill="var(--p-navy-900)" stroke="' + (isSelected ? accent : 'color-mix(in srgb, ' + accent + ' 55%, var(--p-navy-700))') + '" stroke-width="' + (isSelected ? '2.2' : '1.25') + '"/>',
        '  <rect x="12" y="12" width="30" height="30" rx="8"',
        '        fill="color-mix(in srgb, ' + accent + ' 14%, var(--p-navy-950))"',
        '        stroke="color-mix(in srgb, ' + accent + ' 45%, transparent)" stroke-width="1"/>',
        '  <g transform="translate(15, 15)">' + renderNodeIcon(n.icon, n.tone) + '</g>',
        '  <circle cx="' + (n.w - 16) + '" cy="20" r="3.5" fill="' + (isSelected ? 'var(--p-ok-500)' : accent) + '"/>',
        '  <text x="12" y="58" font-family="var(--font-sans)" font-size="11.5" font-weight="700" fill="var(--p-navy-100)">' + escapeHtml(titleText) + '</text>',
        '  <text x="12" y="73" font-family="var(--font-sans)" font-size="9.2" font-weight="500" fill="var(--p-navy-400)">' + escapeHtml(subText) + '</text>',
        '  <rect x="12" y="' + (n.h - 24) + '" width="' + tagW + '" height="16" rx="8"',
        '        fill="color-mix(in srgb, ' + accent + ' 14%, var(--p-navy-950))"',
        '        stroke="color-mix(in srgb, ' + accent + ' 42%, transparent)" stroke-width="0.9"/>',
        '  <text x="' + (12 + tagW / 2) + '" y="' + (n.h - 13) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="700" fill="' + accent + '">' + escapeHtml(n.tag) + '</text>',
        '</g>'
      ].join('\n');
    }).join('\n');

    return [
      '<svg class="sfbp-svg" viewBox="0 0 920 400" preserveAspectRatio="xMidYMid meet" role="group" aria-label="' + escapeHtml(t(bp.title, lang)) + '">',
      '  <defs>',
      '    <pattern id="sfbp-grid" width="24" height="24" patternUnits="userSpaceOnUse">',
      '      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--p-navy-700)" stroke-width="0.6" opacity="0.45"/>',
      '      <circle cx="0" cy="0" r="1" fill="var(--p-teal-400)" opacity="0.35"/>',
      '    </pattern>',
      '    <radialGradient id="sfbp-ambient" cx="50%" cy="35%" r="60%">',
      '      <stop offset="0%" stop-color="var(--p-teal-400)" stop-opacity="0.14"/>',
      '      <stop offset="55%" stop-color="var(--p-blue-450)" stop-opacity="0.06"/>',
      '      <stop offset="100%" stop-color="var(--p-navy-950)" stop-opacity="0"/>',
      '    </radialGradient>',
      '    <filter id="sfbp-glow" x="-20%" y="-20%" width="140%" height="140%">',
      '      <feGaussianBlur stdDeviation="3.5" result="blur"/>',
      '      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>',
      '    </filter>',
      '    <marker id="sfbp-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">',
      '      <path d="M 1 1.5 L 8.5 5 L 1 8.5 Z" fill="var(--p-mint-400)"/>',
      '    </marker>',
      '    <marker id="sfbp-arrow-start-emerald" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">',
      '      <path d="M 9 1.5 L 1.5 5 L 9 8.5 Z" fill="var(--p-mint-400)"/>',
      '    </marker>',
      '    <marker id="sfbp-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">',
      '      <path d="M 1 1.5 L 8.5 5 L 1 8.5 Z" fill="var(--p-blue-450)"/>',
      '    </marker>',
      '    <marker id="sfbp-arrow-start-cyan" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">',
      '      <path d="M 9 1.5 L 1.5 5 L 9 8.5 Z" fill="var(--p-blue-450)"/>',
      '    </marker>',
      '    <marker id="sfbp-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">',
      '      <path d="M 1 1.5 L 8.5 5 L 1 8.5 Z" fill="var(--p-amber-400)"/>',
      '    </marker>',
      '    <marker id="sfbp-arrow-start-amber" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">',
      '      <path d="M 9 1.5 L 1.5 5 L 9 8.5 Z" fill="var(--p-amber-400)"/>',
      '    </marker>',
      '  </defs>',

      '  <!-- Blueprint Dark Slate Canvas -->',
      '  <rect x="0" y="0" width="920" height="400" rx="12" fill="var(--p-navy-950)"/>',
      '  <rect x="0" y="0" width="920" height="400" rx="12" fill="url(#sfbp-grid)"/>',
      '  <rect x="0" y="0" width="920" height="400" rx="12" fill="url(#sfbp-ambient)"/>',

      '  <!-- Top Technical Header Bar -->',
      '  <rect x="16" y="12" width="888" height="28" rx="7" fill="var(--p-navy-900)" stroke="var(--p-navy-700)" stroke-width="1"/>',
      '  <circle cx="30" cy="26" r="4" fill="var(--p-ok-500)"/>',
      '  <text x="42" y="29.5" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--p-navy-100)">' + escapeHtml(bp.code + ' · ARCHITECTURE BLUEPRINT') + '</text>',
      '  <text x="890" y="29.5" text-anchor="end" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--p-teal-300)">INTERACTIVE NODES · CLICK TO INSPECT</text>',

      zonesHtml,
      edgesHtml,
      nodesHtml,
      '</svg>'
    ].join('\n');
  }

  /* ------------------------------------------------------------------------
     INSPECTOR BAR RENDERER
     ------------------------------------------------------------------------ */
  function buildInspectorHtml(bp, node, lang) {
    const ui = UI_STRINGS[lang] || UI_STRINGS.en;
    return [
      '<div class="sfbp-insp-head">',
      '  <div class="sfbp-insp-title-wrap">',
      '    <span class="sfbp-insp-layer">' + escapeHtml(t(node.layer, lang)) + '</span>',
      '    <span class="sfbp-insp-title">' + escapeHtml(t(node.title, lang)) + '</span>',
      '  </div>',
      '  <span class="sfbp-insp-tag">' + escapeHtml(node.tag) + '</span>',
      '</div>',
      '<div class="sfbp-insp-grid">',
      '  <div class="sfbp-insp-card">',
      '    <div class="sfbp-insp-label">' + escapeHtml(ui.fieldHardware) + '</div>',
      '    <div class="sfbp-insp-val">' + escapeHtml(t(node.hardware, lang)) + '</div>',
      '  </div>',
      '  <div class="sfbp-insp-card">',
      '    <div class="sfbp-insp-label">' + escapeHtml(ui.fieldProtocol) + '</div>',
      '    <div class="sfbp-insp-val">' + escapeHtml(t(node.protocol, lang)) + '</div>',
      '  </div>',
      '  <div class="sfbp-insp-card">',
      '    <div class="sfbp-insp-label">' + escapeHtml(ui.fieldRole) + '</div>',
      '    <div class="sfbp-insp-val">' + escapeHtml(t(node.role, lang)) + '</div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  /* ------------------------------------------------------------------------
     MODAL LIFECYCLE, INTERACTIVITY & ACCESSIBILITY
     ------------------------------------------------------------------------ */
  function getOrCreateModal() {
    let backdrop = document.getElementById(MODAL_ID);
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.id = MODAL_ID;
    backdrop.className = 'sfbp-backdrop';
    backdrop.hidden = true;
    backdrop.addEventListener('click', function (ev) {
      if (ev.target === backdrop) {
        closeModal();
      }
    });

    document.body.appendChild(backdrop);
    return backdrop;
  }

  function selectNode(nodeId) {
    const bp = BLUEPRINTS[state.projectId];
    if (!bp) return;
    const node = bp.nodes.find(function (n) { return n.id === nodeId; }) || bp.nodes[0];
    if (!node) return;

    state.selectedNodeId = node.id;
    const lang = getLang();
    const backdrop = document.getElementById(MODAL_ID);
    if (!backdrop) return;

    backdrop.querySelectorAll('.sfbp-node').forEach(function (el) {
      const active = el.getAttribute('data-node-id') === node.id;
      el.classList.toggle('is-selected', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
      const box = el.querySelector('.sfbp-node-box');
      if (box) {
        const nData = bp.nodes.find(function (item) { return item.id === el.getAttribute('data-node-id'); });
        const accent = toneColor(nData ? nData.tone : 'emerald');
        box.setAttribute('stroke', active ? accent : 'color-mix(in srgb, ' + accent + ' 55%, var(--p-navy-700))');
        box.setAttribute('stroke-width', active ? '2.2' : '1.25');
      }
    });

    const inspector = backdrop.querySelector('[data-sfbp-inspector]');
    if (inspector) {
      inspector.innerHTML = buildInspectorHtml(bp, node, lang);
    }
  }

  function renderModalContent() {
    const backdrop = getOrCreateModal();
    const bp = BLUEPRINTS[state.projectId] || BLUEPRINTS['assembly-oee'];
    const lang = getLang();
    const ui = UI_STRINGS[lang] || UI_STRINGS.en;

    const selectedNode = bp.nodes.find(function (n) { return n.id === state.selectedNodeId; })
      || bp.nodes.find(function (n) { return n.id === bp.defaultNode; })
      || bp.nodes[0];
    state.selectedNodeId = selectedNode.id;

    const switcherHtml = BLUEPRINT_ORDER.map(function (id) {
      const item = BLUEPRINTS[id];
      const active = id === bp.id;
      return (
        '<button type="button" class="sfbp-switch-btn" data-sfbp-switch="' + escapeHtml(id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        escapeHtml(t(item.shortLabel, lang)) +
        '</button>'
      );
    }).join('');

    const stackHtml = bp.stack.map(function (pill) {
      return '<span class="sfbp-pill">' + escapeHtml(pill) + '</span>';
    }).join('');

    backdrop.innerHTML = [
      '<div class="sfbp-dialog" role="dialog" aria-modal="true" aria-labelledby="sfbp-modal-title">',
      '  <div class="sfbp-head">',
      '    <div class="sfbp-head-main">',
      '      <div class="sfbp-head-top">',
      '        <span class="sfbp-code">' + escapeHtml(bp.code) + '</span>',
      '        <span class="sfbp-context-badge">' + escapeHtml(t(bp.contextBadge, lang)) + '</span>',
      '      </div>',
      '      <h2 class="sfbp-title" id="sfbp-modal-title">' + escapeHtml(t(bp.title, lang)) + '</h2>',
      '      <p class="sfbp-sub">' + escapeHtml(t(bp.subtitle, lang)) + '</p>',
      '    </div>',
      '    <button type="button" class="sfbp-close" data-sfbp-close aria-label="' + escapeHtml(ui.close) + '">',
      '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">',
      '        <line x1="18" y1="6" x2="6" y2="18"></line>',
      '        <line x1="6" y1="6" x2="18" y2="18"></line>',
      '      </svg>',
      '    </button>',
      '  </div>',
      '  <div class="sfbp-switcher" role="group" aria-label="' + escapeHtml(ui.switchLabel) + '">',
      switcherHtml,
      '  </div>',
      '  <div class="sfbp-body">',
      '    <div class="sfbp-canvas-wrap">',
      buildBlueprintSvg(bp, lang, selectedNode.id),
      '    </div>',
      '    <div class="sfbp-hint">',
      '      <span class="sfbp-hint-left"><span class="sfbp-hint-dot" aria-hidden="true"></span><span>' + escapeHtml(ui.hint) + '</span></span>',
      '      <span class="mono">' + escapeHtml(ui.anonymizedNote) + '</span>',
      '    </div>',
      '    <section class="sfbp-inspector" data-sfbp-inspector aria-live="polite" aria-label="' + escapeHtml(ui.inspectorTitle) + '">',
      buildInspectorHtml(bp, selectedNode, lang),
      '    </section>',
      '    <div class="sfbp-stack-row">',
      '      <span class="sfbp-stack-label">' + escapeHtml(ui.stackLabel) + ':</span>',
      stackHtml,
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');

    /* Bind close button */
    const closeBtn = backdrop.querySelector('[data-sfbp-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    /* Bind blueprint switcher pills */
    backdrop.querySelectorAll('[data-sfbp-switch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextId = btn.getAttribute('data-sfbp-switch');
        if (nextId && BLUEPRINTS[nextId]) {
          state.projectId = nextId;
          state.selectedNodeId = BLUEPRINTS[nextId].defaultNode;
          renderModalContent();
          const activeSwitch = backdrop.querySelector('[data-sfbp-switch="' + nextId + '"]');
          if (activeSwitch) activeSwitch.focus();
        }
      });
    });

    /* Bind clickable & keyboard-accessible SVG nodes */
    const nodeEls = Array.prototype.slice.call(backdrop.querySelectorAll('.sfbp-node'));
    nodeEls.forEach(function (nodeEl, idx) {
      const nodeId = nodeEl.getAttribute('data-node-id');
      nodeEl.addEventListener('click', function () {
        selectNode(nodeId);
      });
      nodeEl.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectNode(nodeId);
        } else if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
          ev.preventDefault();
          const next = nodeEls[(idx + 1) % nodeEls.length];
          if (next) {
            next.focus();
            selectNode(next.getAttribute('data-node-id'));
          }
        } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          const prev = nodeEls[(idx - 1 + nodeEls.length) % nodeEls.length];
          if (prev) {
            prev.focus();
            selectNode(prev.getAttribute('data-node-id'));
          }
        }
      });
    });
  }

  function handleKeydown(ev) {
    if (!state.isOpen) return;
    if (ev.key === 'Escape') {
      ev.preventDefault();
      closeModal();
      return;
    }
    if (ev.key === 'Tab') {
      const backdrop = document.getElementById(MODAL_ID);
      if (!backdrop) return;
      const focusables = Array.prototype.slice.call(
        backdrop.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return !el.disabled && el.offsetParent !== null || el.tagName.toLowerCase() === 'g';
      });
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    }
  }

  function startLangObserver() {
    if (state.langObserver || !('MutationObserver' in window)) return;
    state.langObserver = new MutationObserver(function () {
      if (state.isOpen) {
        renderModalContent();
      }
    });
    state.langObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang']
    });
  }

  function closeModal() {
    if (!state.isOpen) return;
    state.isOpen = false;
    document.removeEventListener('keydown', handleKeydown);
    document.body.style.overflow = '';

    if (state.closeTimer) {
      window.clearTimeout(state.closeTimer);
      state.closeTimer = null;
    }
    const backdrop = document.getElementById(MODAL_ID);
    if (backdrop) {
      backdrop.classList.remove('is-open');
      state.closeTimer = window.setTimeout(function () {
        state.closeTimer = null;
        if (!state.isOpen && backdrop) {
          backdrop.hidden = true;
        }
      }, 190);
    }

    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      try {
        state.lastFocused.focus();
      } catch (_) {
        /* ignore focus restore failure */
      }
    }
    state.lastFocused = null;
  }

  function openProjectBlueprint(projectId) {
    injectStyles();
    startLangObserver();

    const resolved = resolveProjectId(projectId);
    state.projectId = resolved;
    state.selectedNodeId = BLUEPRINTS[resolved].defaultNode;

    if (!state.isOpen) {
      state.lastFocused = document.activeElement;
    }

    renderModalContent();

    const backdrop = getOrCreateModal();
    if (state.closeTimer) {
      window.clearTimeout(state.closeTimer);
      state.closeTimer = null;
    }
    backdrop.hidden = false;
    state.isOpen = true;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeydown);

    window.requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
      const closeBtn = backdrop.querySelector('[data-sfbp-close]');
      if (closeBtn) closeBtn.focus();
    });
  }

  window.openProjectBlueprint = openProjectBlueprint;
})();
