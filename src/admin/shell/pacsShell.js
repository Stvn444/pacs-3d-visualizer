// Interactive Windows PACS PowerShell / DCMTK & SQL Command Interpreter

export function executeShellCommand(rawInput, state, { logAudit, checkMissions }) {
  const cmd = rawInput.trim();
  if (!cmd) return { html: '' };

  const lower = cmd.toLowerCase();

  if (lower === 'help') {
    return {
      html: `<span class="term-ok">Available Windows PACS Administrator Commands:</span>
  ipconfig                                   Show Windows PACS Admin workstation network/VLAN config
  netstat -an                                Show active listening DICOM &amp; HL7 TCP ports (104/105/11112/6661)
  ping &lt;ip&gt;                                  Test TCP/IP reachability to a scanner or server
  echoscu -aet &lt;calling&gt; -aec &lt;called&gt; &lt;ip&gt; &lt;port&gt;  Run DICOM C-ECHO connectivity verification
  findscu -mwl [CT|MR|DX|XA|US]              Query DICOM Modality Worklist (MWL_BROKER_01:105)
  storescu &lt;callingAE&gt; &lt;calledAE&gt;            Simulate pushing a DICOM study to PACS/CPACS
  dcmdump &lt;Accession#&gt;                       Dump real DICOM (Group,Element) tags for a live study
  hl7status                                  Display HL7 Interface Engine channel queues &amp; ACK state
  hl7parse [MSG-901|MSG-900|MSG-899]         Decode a raw HL7 v2 message segment-by-segment
  sql &lt;query&gt;                                Query live PACS database (studies, exceptions, modalities)
  clear                                      Clear terminal output`,
    };
  }

  if (lower === 'ipconfig') {
    return {
      html: `<span class="term-ok">Windows IP Configuration — RAD-ADM-04 (Eisenhower Imaging VLAN)</span>
  Ethernet adapter Hospital-Imaging-10GbE:
    Connection-specific DNS Suffix  : emc.local
    IPv4 Address. . . . . . . . . . : 10.42.20.44
    Subnet Mask . . . . . . . . . . : 255.255.0.0
    Default Gateway . . . . . . . . : 10.42.0.1
    PACS Core Target  . . . . . . . : 10.42.8.100:104 (PACS_PROD)
    CPACS Core Target . . . . . . . : 10.42.8.105:11112 (CPACS_CORE)`,
    };
  }

  if (lower.startsWith('netstat')) {
    const mwlChan = state.hl7Channels.find((c) => c.id === 'ch-orm');
    const mwlState = mwlChan && mwlChan.status === 'BLOCKED' ? '<span class="term-err">CLOSE_WAIT (HUNG)</span>' : '<span class="term-ok">LISTENING</span>';
    return {
      html: `<span class="term-ok">Active Enterprise Imaging TCP Listeners (netstat -an):</span>
  Proto  Local Address          Service                   State
  TCP    10.42.8.100:104        PACS_PROD (DICOM)         <span class="term-ok">LISTENING</span>
  TCP    10.42.8.105:11112      CPACS_CORE (Cardiology)   <span class="term-ok">LISTENING</span>
  TCP    10.42.4.25:105         MWL_BROKER_01 (C-FIND)    ${mwlState}
  TCP    10.42.4.25:6661        HL7_ORM_OUT (MLLP)        ${mwlState}
  TCP    10.42.4.25:6668        HL7_ORU_REPORTS (MLLP)    <span class="term-ok">LISTENING</span>`,
    };
  }

  if (lower.startsWith('dcmdump')) {
    const acc = (cmd.split(/\s+/)[1] || 'ACC-88412').toUpperCase();
    const st = state.studies.find((s) => s.accession.toUpperCase() === acc);
    if (!st) {
      return {
        html: `<span class="term-err">dcmdump: Study "${acc}" not found in active Worklist.</span>
<span class="term-warn">Try: dcmdump ACC-88412  or  dcmdump ACC-91024</span>`,
      };
    }
    logAudit('CLI', 'INFO', `dcmdump inspected DICOM header tags for ${st.accession}.`);
    return {
      html: `<span class="term-ok"># Dicom-Data-Set (Explicit VR Little Endian) — ${st.accession}</span>
(0008,0050) SH [${st.accession}]                  # AccessionNumber (Links to Epic)
(0008,0060) CS [${st.modality}]                         # Modality
(0008,1030) LO [${st.description}]
(0008,103E) LO [${st.seriesDesc}]    # SeriesDescription (Hanging Protocol Key)
(0010,0010) PN [${st.patient}]                  # PatientName
(0010,0020) LO [${st.mrn}]                 # PatientID (MRN)
(0010,0030) DA [${st.dob.replace(/-/g, '')}]                   # PatientBirthDate
(0020,000D) UI [1.2.840.113619.2.55.${st.accession.replace(/\D/g, '')}]  # StudyInstanceUID`,
    };
  }

  if (lower.startsWith('hl7parse')) {
    const mid = (cmd.split(/\s+/)[1] || 'MSG-901').toUpperCase();
    const msg = state.hl7Messages.find((m) => m.id.toUpperCase() === mid);
    if (!msg) {
      return { html: `<span class="term-err">hl7parse: Message "${mid}" not found. Try MSG-901, MSG-900, or MSG-899.</span>` };
    }
    const explains = {
      MSH: 'Header (Sender, Receiver, Message Type)',
      PID: 'Patient Demographics (MRN, Name, DOB, Sex)',
      ORC: 'Common Order Control (New Order / STAT Priority)',
      OBR: 'Order Request (Accession # & Exam Code / Status F=Final)',
      OBX: 'Observation Text (Signed Physician Impression)',
      EVN: 'Event Timestamp (ADT update trigger)',
      PV1: 'Patient Visit Location (ER / ICU Bed)',
    };
    const decoded = msg.raw
      .split('\n')
      .map((line) => {
        const seg = line.slice(0, 3);
        return `  <span class="term-ok">${seg}</span> -> ${explains[seg] || 'HL7 Segment'}\n       ${line}`;
      })
      .join('\n');
    return { html: `<span class="term-ok">Decoded HL7 v2 Message ${msg.id} (${msg.type} · ${msg.status}):</span>\n${decoded}` };
  }

  if (lower === 'clear') {
    return { clear: true, html: '' };
  }

  // PING
  if (lower.startsWith('ping ')) {
    const ip = cmd.split(/\s+/)[1];
    const mod = state.modalities.find((m) => m.ip === ip);
    const knownServer = ip === '10.42.8.100' || ip === '10.42.8.105' || ip === '10.42.4.25';
    if (mod || knownServer) {
      return {
        html: `Pinging ${ip} with 32 bytes of data:
Reply from ${ip}: bytes=32 time=2ms TTL=128
Reply from ${ip}: bytes=32 time=1ms TTL=128
Reply from ${ip}: bytes=32 time=2ms TTL=128
<span class="term-ok">Packets: Sent = 3, Received = 3, Lost = 0 (0% loss)</span>`,
      };
    }
    return {
      html: `Pinging ${ip} with 32 bytes of data:
<span class="term-err">Request timed out. (Host not found in hospital imaging VLAN 10.42.x.x)</span>`,
    };
  }

  // ECHOSCU (Real DCMTK syntax!)
  if (lower.startsWith('echoscu')) {
    const aetMatch = cmd.match(/-aet\s+(\S+)/i);
    const aecMatch = cmd.match(/-aec\s+(\S+)/i);
    const parts = cmd.split(/\s+/);
    const calling = aetMatch ? aetMatch[1] : parts[1];
    const called = aecMatch ? aecMatch[1] : parts[2];
    const mod = state.modalities.find((m) => m.callingAE === calling);

    if (!calling || !called) {
      return {
        html: `<span class="term-warn">Usage: echoscu -aet &lt;CallingAE&gt; -aec &lt;CalledAE&gt; &lt;IP&gt; &lt;Port&gt;</span>
Example: echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104`,
      };
    }

    if (!mod) {
      return {
        html: `I: Requesting Association (${calling} -> ${called})
<span class="term-err">E: Association Rejected — Calling AE Title "${calling}" is not registered in PACS Modality Table.</span>`,
      };
    }

    const validCalled = mod.calledAE === mod.expectedCalledAE && called === mod.expectedCalledAE;
    if (!validCalled) {
      logAudit('CLI', 'ERROR', `echoscu FAILED: ${calling} -> ${called} (Config has "${mod.calledAE}", expected "${mod.expectedCalledAE}")`);
      return {
        html: `I: Requesting Association (${calling} -> ${called} @ ${mod.ip}:${mod.port})
<span class="term-err">E: Association Rejected (Reason 7: Called AE Title Not Recognized)</span>
<span class="term-warn">Hint: ${mod.callingAE} currently targets "${mod.calledAE}". Fix it in Modalities / AE Config to "${mod.expectedCalledAE}".</span>`,
      };
    }

    mod.status = 'ONLINE';
    mod.lastEcho = '0x0000 OK (8ms via CLI)';
    logAudit('CLI', 'INFO', `echoscu SUCCESS: ${calling} -> ${called} [0x0000 · 8ms]`);
    checkMissions();
    return {
      html: `I: Requesting Association (${calling} -> ${called})
I: Association Accepted (Max Send PDV: 16372)
I: Sending Echo Request (MsgID 1)
<span class="term-ok">I: Received Echo Response (Status: 0x0000 Success · 8ms)</span>
I: Releasing Association`,
    };
  }

  // FINDSCU (Modality Worklist query)
  if (lower.startsWith('findscu')) {
    const mwlChan = state.hl7Channels.find((c) => c.id === 'ch-orm');
    if (mwlChan && mwlChan.status === 'BLOCKED') {
      return {
        html: `I: Querying MWL_BROKER_01 (10.42.4.25:105) via DICOM C-FIND...
<span class="term-err">E: 0 scheduled exams returned — MWL_BROKER_01 HL7 ORM channel is BLOCKED (${mwlChan.queued} orders queued)!</span>
<span class="term-warn">Hint: Open "HL7 & MWL Engine" tab and restart MWL_BROKER_01.</span>`,
      };
    }

    const filterMod = cmd.split(/\s+/).find((p) => ['CT', 'MR', 'DX', 'XA', 'US'].includes(p.toUpperCase()));
    const orders = state.risOrders.filter((o) => !filterMod || o.modality === filterMod.toUpperCase());
    const rows = orders
      .map(
        (o) =>
          `  ${o.accession.padEnd(11)} | ${o.mrn.padEnd(11)} | ${o.modality.padEnd(3)} | ${o.patient.padEnd(18)} | ${o.exam}`
      )
      .join('\n');

    logAudit('CLI', 'INFO', `findscu MWL query returned ${orders.length} scheduled exam(s).`);
    return {
      html: `I: Querying MWL_BROKER_01 (10.42.4.25:105) via DICOM C-FIND...
<span class="term-ok">I: Returned ${orders.length} Modality Worklist entries:</span>
  ACCESSION   | MRN         | MOD | PATIENT            | EXAM
  ------------+-------------+-----+--------------------+------------------------------
${rows || '  (No matching scheduled orders)'}`,
    };
  }

  // STORESCU
  if (lower.startsWith('storescu')) {
    const parts = cmd.split(/\s+/);
    const src = parts[1] || 'CT_ER_01';
    const dst = parts[2] || 'PACS_PROD';
    const mod = state.modalities.find((m) => m.callingAE === src);
    if (!mod || mod.calledAE !== mod.expectedCalledAE || dst !== mod.expectedCalledAE) {
      return {
        html: `<span class="term-err">E: C-STORE Failed — Verify "${src}" is ONLINE and targets "${mod?.expectedCalledAE || 'PACS_PROD'}".</span>`,
      };
    }
    const acc = `ACC-${Math.floor(88600 + Math.random() * 300)}`;
    state.studies.unshift({
      id: `ST-${Date.now()}`,
      accession: acc,
      mrn: 'MRN-901244',
      patient: 'TEST, DICOM_PHANTOM',
      dob: '1980-01-01',
      sex: 'O',
      modality: mod.modality,
      department: mod.modality === 'XA' || mod.modality === 'US' ? 'Cardiology (CPACS)' : 'Radiology',
      description: `${mod.modality} QA TEST STUDY (CLI STORESCU)`,
      seriesDesc: 'QA PHANTOM AXIAL',
      images: 16,
      priority: 'ROUTINE',
      status: 'UNREAD',
      aeSource: src,
      archive: 'Tier-1 NVMe + VNA',
      priors: 'No Prior',
      studyTime: new Date().toTimeString().slice(0, 5),
    });
    logAudit('CLI', 'INFO', `storescu pushed ${acc} from ${src} -> ${dst} (16 instances).`);
    return {
      html: `I: Sending DICOM C-STORE (${src} -> ${dst})
<span class="term-ok">I: 16/16 instances stored & indexed as ${acc} — now visible in Studies & Worklist!</span>`,
    };
  }

  // HL7STATUS
  if (lower === 'hl7status') {
    const lines = state.hl7Channels
      .map(
        (c) =>
          `  ${c.name.padEnd(34)} | ${c.status.padEnd(8)} | Queued: ${String(c.queued).padEnd(3)} | ${c.lastAck}`
      )
      .join('\n');
    return {
      html: `<span class="term-ok">HL7 Interface Engine Channel Status:</span>\n${lines}`,
    };
  }

  // SQL QUERY ENGINE (Against Live Studies & Exceptions!)
  if (lower.startsWith('sql ')) {
    const q = cmd.slice(4).replace(/^["']|["']$/g, '').trim();
    const ql = q.toLowerCase();
    state.sqlAudited = true;
    checkMissions();

    let rows = [];
    if (ql.includes('from exceptions')) {
      rows = state.exceptions.map(
        (e) => `${e.id.padEnd(7)} | ${e.sentAccession.padEnd(10)} | ${e.sentMrn.padEnd(11)} | ${e.modality.padEnd(3)} | ${e.reason}`
      );
      logAudit('SQL', 'INFO', `Executed SQL query against exceptions (${rows.length} rows).`);
      return {
        html: `<span class="term-ok">SQL Result (${rows.length} rows from exceptions):</span>
  ID      | SENT_ACC   | SENT_MRN    | MOD | REASON
  --------+------------+-------------+-----+-----------------------------------
${rows.length ? rows.map((r) => '  ' + r).join('\n') : '  (0 rows — Exception Queue is clear!)'}`,
      };
    }

    if (ql.includes('from modalities')) {
      rows = state.modalities.map(
        (m) => `${m.callingAE.padEnd(13)} | ${m.calledAE.padEnd(11)} | ${m.ip.padEnd(12)} | ${String(m.port).padEnd(5)} | ${m.status}`
      );
      logAudit('SQL', 'INFO', `Executed SQL query against modalities (${rows.length} rows).`);
      return {
        html: `<span class="term-ok">SQL Result (${rows.length} rows from modalities):</span>
  CALLING_AE    | CALLED_AE   | IP           | PORT  | STATUS
  --------------+-------------+--------------+-------+--------
${rows.map((r) => '  ' + r).join('\n')}`,
      };
    }

    // Default: studies table
    let filtered = [...state.studies];
    if (ql.includes("priority='stat'") || ql.includes('priority="stat"')) {
      filtered = filtered.filter((s) => s.priority === 'STAT');
    }
    if (ql.includes("status='unread'") || ql.includes('status="unread"')) {
      filtered = filtered.filter((s) => s.status === 'UNREAD');
    }
    if (ql.includes("modality='ct'") || ql.includes('modality="ct"')) {
      filtered = filtered.filter((s) => s.modality === 'CT');
    }
    if (ql.includes('cpacs') || ql.includes("modality='xa'")) {
      filtered = filtered.filter((s) => s.department.includes('CPACS'));
    }

    rows = filtered.map(
      (s) =>
        `  ${s.accession.padEnd(10)} | ${s.mrn.padEnd(11)} | ${s.modality.padEnd(3)} | ${s.priority.padEnd(7)} | ${s.status.padEnd(11)} | ${s.patient}`
    );
    logAudit('SQL', 'INFO', `Executed SQL query: ${q} (${rows.length} rows).`);
    return {
      html: `<span class="term-ok">SQL Result (${rows.length} rows from studies):</span>
  ACCESSION  | MRN         | MOD | PRIOR   | STATUS      | PATIENT
  -----------+-------------+-----+---------+-------------+-------------------
${rows.length ? rows.join('\n') : '  (0 matching rows)'}`,
    };
  }

  return {
    html: `<span class="term-err">Command not recognized: "${cmd}"</span>\nType <span class="term-ok">help</span> to see supported DICOM, HL7, and SQL commands.`,
  };
}
