import"./modulepreload-polyfill-B5Qt9EMX.js";function V(){return{activeTab:"studies",selectedStudyId:"ST-1001",auditLog:[{time:"08:12:04",user:"SYSTEM",level:"INFO",msg:"Enterprise PACS Admin Console v4.2 connected to PACS_PROD (10.42.8.100:104) & CPACS_CORE (10.42.8.105:11112)."},{time:"08:14:19",user:"ALERT",level:"ERROR",msg:'CT_ER_01 C-STORE association rejected — Called AE Title "PACS_PRO" unrecognized.'},{time:"08:15:02",user:"ALERT",level:"WARN",msg:"HL7 outbound thread MWL_BROKER_01 stalled (14 ORM^O01 orders queued — ACK timeout)."},{time:"08:16:40",user:"ALERT",level:"WARN",msg:"2 unmatched studies quarantined in PACS Exception Queue (Accession / MRN mismatch)."},{time:"08:17:11",user:"TICKET",level:"WARN",msg:"RAD-WS-014 (Dr. Chen): CT Chest Hanging Protocol mismatch & Dictation Sync offline."}],studies:[{id:"ST-1001",accession:"ACC-88412",mrn:"MRN-492018",patient:"DOE, JANE",dob:"1968-04-12",sex:"F",modality:"CT",department:"Radiology",description:"CT HEAD WO CONTRAST (STAT)",seriesDesc:"AXIAL BRAIN 1.25MM STD",images:312,priority:"STAT",status:"UNREAD",aeSource:"CT_ER_01",archive:"Tier-1 NVMe + VNA",priors:"2025-11-14 CT HEAD (Prefetched)",studyTime:"08:11"},{id:"ST-1002",accession:"ACC-88459",mrn:"MRN-310844",patient:"RAMIREZ, CARLOS",dob:"1979-09-23",sex:"M",modality:"MR",department:"Radiology",description:"MRI BRAIN W/ & W/O CONTRAST",seriesDesc:"AX T2 FLAIR FS",images:640,priority:"ROUTINE",status:"UNREAD",aeSource:"MR_3T_02",archive:"Tier-1 NVMe + VNA",priors:"2025-08-02 MRI BRAIN (Prefetched)",studyTime:"07:54"},{id:"ST-1003",accession:"ACC-91024",mrn:"MRN-775210",patient:"PATEL, ANITA",dob:"1957-02-08",sex:"F",modality:"XA",department:"Cardiology (CPACS)",description:"LEFT HEART CATHETERIZATION + CINE",seriesDesc:"CORONARY ANGIO LAO 40 15FPS",images:28,priority:"STAT",status:"IN_PROGRESS",aeSource:"CARD_CATH_01",archive:"CPACS Core + Cloud VNA",priors:"2025-06-19 TTE ECHO (EF 58%)",studyTime:"08:02"},{id:"ST-1004",accession:"ACC-88401",mrn:"MRN-551902",patient:"NGUYEN, DAVID",dob:"1985-11-30",sex:"M",modality:"CT",department:"Radiology",description:"CT CHEST W/ CONTRAST PE PROTOCOL",seriesDesc:"AX CHEST 1.25MM PE",images:428,priority:"STAT",status:"FINAL",aeSource:"CT_ER_01",archive:"Tier-1 NVMe + VNA",priors:"No Prior",studyTime:"07:18"},{id:"ST-1005",accession:"ACC-91018",mrn:"MRN-209441",patient:"GARCIA, MARIA",dob:"1962-07-15",sex:"F",modality:"US",department:"Cardiology (CPACS)",description:"TRANSTHORACIC ECHOCARDIOGRAM (TTE)",seriesDesc:"PLAX 2D DOPPLER CINE + DICOM SR",images:64,priority:"ROUTINE",status:"FINAL",aeSource:"CARD_ECHO_02",archive:"CPACS Core + Cloud VNA",priors:"2024-12-10 TTE ECHO",studyTime:"06:50"}],exceptions:[{id:"EX-501",reason:"Accession # Not Found in RIS",sentAccession:"8850",sentMrn:"MRN-604912",sentPatient:"WILLIAMS, ROBERT",dob:"1954-06-19",modality:"DX",aeSource:"DX_INPT_04",description:"XR CHEST PORTABLE 1V (ICU)",images:2,arrivedAt:"08:09",expectedOrderId:"ORD-ICU-1"},{id:"EX-502",reason:"MRN Mismatch (Potential Wrong Patient)",sentAccession:"ACC-88514",sentMrn:"MRN-492019",sentPatient:"DOE, JANE",dob:"1968-04-12",modality:"CT",aeSource:"CT_ER_01",description:"CT ABDOMEN PELVIS W/ CONTRAST",images:380,arrivedAt:"08:13",expectedOrderId:"ORD-ER-2"}],risOrders:[{orderId:"ORD-ICU-1",accession:"ACC-88501",mrn:"MRN-604912",patient:"WILLIAMS, ROBERT",dob:"1954-06-19",modality:"DX",exam:"XR CHEST PORTABLE 1V (ICU)",risStatus:"ARRIVED — AWAITING IMAGES",source:"Epic Radiant"},{orderId:"ORD-ER-2",accession:"ACC-88514",mrn:"MRN-492018",patient:"DOE, JANE",dob:"1968-04-12",modality:"CT",exam:"CT ABDOMEN PELVIS W/ CONTRAST",risStatus:"ARRIVED — AWAITING IMAGES",source:"Epic Radiant"},{orderId:"ORD-CARD-3",accession:"ACC-91031",mrn:"MRN-883104",patient:"LOPEZ, ELENA",dob:"1971-03-04",modality:"US",exam:"STRESS ECHOCARDIOGRAM",risStatus:"SCHEDULED (MWL)",source:"Epic Cupid"}],modalities:[{id:"mod-ct1",name:"ER CT Scanner 01 (Philips Incisive)",modality:"CT",callingAE:"CT_ER_01",calledAE:"PACS_PRO",expectedCalledAE:"PACS_PROD",ip:"10.42.12.21",port:104,mwl:!0,status:"ERROR",lastEcho:"REJECTED (Reason 7: Unknown Called AE)"},{id:"mod-mr2",name:"3T MRI Suite 02",modality:"MR",callingAE:"MR_3T_02",calledAE:"PACS_PROD",expectedCalledAE:"PACS_PROD",ip:"10.42.12.24",port:104,mwl:!0,status:"ONLINE",lastEcho:"0x0000 OK (9ms)"},{id:"mod-dx4",name:"Inpatient Portable Digital X-Ray 04",modality:"DX",callingAE:"DX_INPT_04",calledAE:"PACS_PROD",expectedCalledAE:"PACS_PROD",ip:"10.42.12.38",port:104,mwl:!0,status:"ONLINE",lastEcho:"0x0000 OK (14ms)"},{id:"mod-cath1",name:"Cardiology Cath Lab 01 (Azurion)",modality:"XA",callingAE:"CARD_CATH_01",calledAE:"CPACS_CORE",expectedCalledAE:"CPACS_CORE",ip:"10.42.18.15",port:11112,mwl:!0,status:"ONLINE",lastEcho:"0x0000 OK (7ms)"},{id:"mod-echo2",name:"Cardiology Echo Cart 02 (EPIQ)",modality:"US",callingAE:"CARD_ECHO_02",calledAE:"CPACS_CORE",expectedCalledAE:"CPACS_CORE",ip:"10.42.18.22",port:11112,mwl:!0,status:"ONLINE",lastEcho:"0x0000 OK (12ms)"}],hl7Channels:[{id:"ch-adt",name:"EPIC_RADIANT_ADT (Inbound)",direction:"EHR -> PACS",port:"10.42.4.25:6660",types:"ADT^A08, ADT^A40 (Merge)",status:"RUNNING",queued:0,lastAck:"AA (4ms)"},{id:"ch-orm",name:"MWL_BROKER_01 (ORM -> Scanners)",direction:"RIS -> MWL Broker",port:"10.42.4.25:6661",types:"ORM^O01 (Orders)",status:"BLOCKED",queued:14,lastAck:"TIMEOUT (Hung MLLP Socket)"},{id:"ch-cupid",name:"EPIC_CUPID_CARD (Bidirectional)",direction:"Cupid <-> CPACS",port:"10.42.4.25:6664",types:"ORM^O01, ORU^R01, DICOM SR",status:"RUNNING",queued:0,lastAck:"AA (6ms)"},{id:"ch-oru",name:"DICTATION_ORU_OUT (Reports)",direction:"Workstation -> EHR",port:"10.42.4.25:6668",types:"ORU^R01 (Final Reports)",status:"RUNNING",queued:0,lastAck:"AA (5ms)"}],hl7Messages:[{id:"MSG-901",time:"08:14:55",channel:"MWL_BROKER_01",type:"ORM^O01",status:"QUEUED",raw:`MSH|^~\\&|EPIC_RADIANT|EMC|MWL_BROKER_01|EMC|20261203081455||ORM^O01|MSG901|P|2.5
PID|1||MRN-492018^^^EMC||DOE^JANE||19680412|F
ORC|NW|ORD-ER-2|||||^^^202612030814^^STAT
OBR|1|ORD-ER-2|ACC-88514|CT_ABD_PEL^CT ABDOMEN PELVIS W CONTRAST`},{id:"MSG-900",time:"08:08:12",channel:"EPIC_RADIANT_ADT",type:"ADT^A08",status:"DELIVERED (AA)",raw:`MSH|^~\\&|EPIC_ADT|EMC|PACS_PROD|EMC|20261203080812||ADT^A08|MSG900|P|2.5
EVN|A08|20261203080812
PID|1||MRN-604912^^^EMC||WILLIAMS^ROBERT||19540619|M
PV1|1|I|ICU^204^A||||1204^SMITH^LAURA`},{id:"MSG-899",time:"07:41:09",channel:"DICTATION_ORU_OUT",type:"ORU^R01",status:"DELIVERED (AA)",raw:`MSH|^~\\&|POWERSCRIBE|EMC|EPIC_RADIANT|EMC|20261203074109||ORU^R01|MSG899|P|2.5
PID|1||MRN-551902^^^EMC||NGUYEN^DAVID||19851130|M
OBR|1|ORD-7701|ACC-88401|CT_CHEST_PE|||20261203074109|||||||||||F
OBX|1|TX|IMPRESSION||No acute pulmonary embolism. Lungs clear.`}],hangingProtocols:[{id:"hp-chest",physician:"Dr. S. Chen (Body / ER Radiology)",workstation:"RAD-WS-014 (Barco 6MP Dual)",name:"CT Chest + Prior Comparison",modality:"CT",seriesMatch:"CHEST_EXACT_ONLY",layout:"1x1",prefetchMonths:0,dictationSync:"DISCONNECTED",examFilter:"STAT ER Unread"},{id:"hp-neuro",physician:"Dr. M. Alvarez (Neuroradiology)",workstation:"RAD-WS-009 (Barco 6MP Dual)",name:"MRI Brain Multi-Sequence",modality:"MR",seriesMatch:"*FLAIR*, *T1*, *DWI*",layout:"2x2 MPR",prefetchMonths:24,dictationSync:"CONNECTED",examFilter:"Neuro & STAT Stroke"},{id:"hp-card",physician:"Dr. R. Patel (Interventional Cardiology)",workstation:"CARD-WS-003 (CPACS Cine Station)",name:"Cardiac Cath XA + Echo SR",modality:"XA",seriesMatch:"*ANGIO*, *CINE*",layout:"Cardiology 2x2 Cine",prefetchMonths:36,dictationSync:"CONNECTED",examFilter:"Cardiology CPACS Unread"}],users:[{id:"usr-1",username:"s.chen",fullName:"Dr. Sarah Chen",dept:"Body / ER Radiology",role:"Radiologist",adGroup:"SG_PACS_RADIOLOGISTS",perms:"Diagnostic View, Hanging Protocols, Sign Reports (ORU), Prior Prefetch",hrStatus:"ACTIVE",pacsStatus:"ACTIVE"},{id:"usr-2",username:"r.patel",fullName:"Dr. Raj Patel",dept:"Interventional Cardiology",role:"Cardiologist",adGroup:"SG_CPACS_CARDIOLOGY",perms:"CPACS Cine View, DICOM SR Measurements, Sign Cardiology Reports",hrStatus:"ACTIVE",pacsStatus:"ACTIVE"},{id:"usr-3",username:"t.brooks",fullName:"Tyler Brooks (Travel Tech)",dept:"CT / Radiology",role:"Imaging Technologist",adGroup:"SG_RAD_TECHNOLOGISTS",perms:"MWL Query, Modality QA/Upload (NO Sign Report, NO Delete)",hrStatus:"TERMINATED",pacsStatus:"ACTIVE"},{id:"usr-4",username:"m.keller",fullName:"Marcus Keller",dept:"Outpatient Billing",role:"Billing View-Only",adGroup:"SG_BILLING_RO",perms:"Billing Status Only — NO Clinical Chart / VIP Image Access",hrStatus:"ACTIVE",pacsStatus:"ACTIVE"}],hipaaAudit:[{id:"ha-1",time:"08:02:14",user:"s.chen",role:"ER Radiologist",patient:"VANCE, ELEANOR",mrn:"MRN-990011",vip:!0,action:"VIEW_STUDY",workstation:"RAD-WS-014 (10.42.20.44)",note:"Assigned STAT CT Head order (ACC-99012) — Verified Care Team.",suspicious:!1,escalated:!1},{id:"ha-2",time:"08:11:47",user:"m.keller",role:"Outpatient Billing",patient:"VANCE, ELEANOR",mrn:"MRN-990011",vip:!0,action:"BREAK_GLASS_VIEW",workstation:"BILL-PC-09 (10.42.55.18)",note:"ANOMALY: Off-duty billing user opened VIP Board Member CT Head with NO clinical relationship!",suspicious:!0,escalated:!1},{id:"ha-3",time:"08:05:30",user:"r.patel",role:"Interventional Cardiologist",patient:"PATEL, ANITA",mrn:"MRN-775210",vip:!1,action:"VIEW_CINE",workstation:"CARD-WS-003 (10.42.22.11)",note:"Active Cath Lab procedure (ACC-91024) — Verified Care Team.",suspicious:!1,escalated:!1}],downtime:{phase:0,completed:!1,statFlushed:!1,buffers:[{ae:"CT_ER_01",priority:"STAT",total:4,buffered:0,ingested:4,replicated:!0},{ae:"CARD_CATH_01",priority:"STAT",total:2,buffered:0,ingested:2,replicated:!0},{ae:"MR_3T_02",priority:"ROUTINE",total:2,buffered:0,ingested:2,replicated:!0},{ae:"DX_INPT_04",priority:"ROUTINE",total:7,buffered:0,ingested:7,replicated:!0}]},missions:{fixCtEcho:!1,reconcileException:!1,fixMwlChannel:!1,onboardModality:!1,fixHangingProtocol:!1,runSqlAndSign:!1,hipaaSecurity:!1,completeDowntime:!1},sqlAudited:!1,reportSigned:!1,oncallSolved:{},examAnswers:{}}}function ne(s,e,{logAudit:a,checkMissions:d}){const n=s.trim();if(!n)return{html:""};const c=n.toLowerCase();if(c==="help")return{html:`<span class="term-ok">Available Windows PACS Administrator Commands:</span>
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
  clear                                      Clear terminal output`};if(c==="ipconfig")return{html:`<span class="term-ok">Windows IP Configuration — RAD-ADM-04 (Eisenhower Imaging VLAN)</span>
  Ethernet adapter Hospital-Imaging-10GbE:
    Connection-specific DNS Suffix  : emc.local
    IPv4 Address. . . . . . . . . . : 10.42.20.44
    Subnet Mask . . . . . . . . . . : 255.255.0.0
    Default Gateway . . . . . . . . : 10.42.0.1
    PACS Core Target  . . . . . . . : 10.42.8.100:104 (PACS_PROD)
    CPACS Core Target . . . . . . . : 10.42.8.105:11112 (CPACS_CORE)`};if(c.startsWith("netstat")){const r=e.hl7Channels.find(l=>l.id==="ch-orm"),i=r&&r.status==="BLOCKED"?'<span class="term-err">CLOSE_WAIT (HUNG)</span>':'<span class="term-ok">LISTENING</span>';return{html:`<span class="term-ok">Active Enterprise Imaging TCP Listeners (netstat -an):</span>
  Proto  Local Address          Service                   State
  TCP    10.42.8.100:104        PACS_PROD (DICOM)         <span class="term-ok">LISTENING</span>
  TCP    10.42.8.105:11112      CPACS_CORE (Cardiology)   <span class="term-ok">LISTENING</span>
  TCP    10.42.4.25:105         MWL_BROKER_01 (C-FIND)    ${i}
  TCP    10.42.4.25:6661        HL7_ORM_OUT (MLLP)        ${i}
  TCP    10.42.4.25:6668        HL7_ORU_REPORTS (MLLP)    <span class="term-ok">LISTENING</span>`}}if(c.startsWith("dcmdump")){const r=(n.split(/\s+/)[1]||"ACC-88412").toUpperCase(),i=e.studies.find(l=>l.accession.toUpperCase()===r);return i?(a("CLI","INFO",`dcmdump inspected DICOM header tags for ${i.accession}.`),{html:`<span class="term-ok"># Dicom-Data-Set (Explicit VR Little Endian) — ${i.accession}</span>
(0008,0050) SH [${i.accession}]                  # AccessionNumber (Links to Epic)
(0008,0060) CS [${i.modality}]                         # Modality
(0008,1030) LO [${i.description}]
(0008,103E) LO [${i.seriesDesc}]    # SeriesDescription (Hanging Protocol Key)
(0010,0010) PN [${i.patient}]                  # PatientName
(0010,0020) LO [${i.mrn}]                 # PatientID (MRN)
(0010,0030) DA [${i.dob.replace(/-/g,"")}]                   # PatientBirthDate
(0020,000D) UI [1.2.840.113619.2.55.${i.accession.replace(/\D/g,"")}]  # StudyInstanceUID`}):{html:`<span class="term-err">dcmdump: Study "${r}" not found in active Worklist.</span>
<span class="term-warn">Try: dcmdump ACC-88412  or  dcmdump ACC-91024</span>`}}if(c.startsWith("hl7parse")){const r=(n.split(/\s+/)[1]||"MSG-901").toUpperCase(),i=e.hl7Messages.find(t=>t.id.toUpperCase()===r);if(!i)return{html:`<span class="term-err">hl7parse: Message "${r}" not found. Try MSG-901, MSG-900, or MSG-899.</span>`};const l={MSH:"Header (Sender, Receiver, Message Type)",PID:"Patient Demographics (MRN, Name, DOB, Sex)",ORC:"Common Order Control (New Order / STAT Priority)",OBR:"Order Request (Accession # & Exam Code / Status F=Final)",OBX:"Observation Text (Signed Physician Impression)",EVN:"Event Timestamp (ADT update trigger)",PV1:"Patient Visit Location (ER / ICU Bed)"},m=i.raw.split(`
`).map(t=>{const p=t.slice(0,3);return`  <span class="term-ok">${p}</span> -> ${l[p]||"HL7 Segment"}
       ${t}`}).join(`
`);return{html:`<span class="term-ok">Decoded HL7 v2 Message ${i.id} (${i.type} · ${i.status}):</span>
${m}`}}if(c==="clear")return{clear:!0,html:""};if(c.startsWith("ping ")){const r=n.split(/\s+/)[1];return e.modalities.find(m=>m.ip===r)||(r==="10.42.8.100"||r==="10.42.8.105"||r==="10.42.4.25")?{html:`Pinging ${r} with 32 bytes of data:
Reply from ${r}: bytes=32 time=2ms TTL=128
Reply from ${r}: bytes=32 time=1ms TTL=128
Reply from ${r}: bytes=32 time=2ms TTL=128
<span class="term-ok">Packets: Sent = 3, Received = 3, Lost = 0 (0% loss)</span>`}:{html:`Pinging ${r} with 32 bytes of data:
<span class="term-err">Request timed out. (Host not found in hospital imaging VLAN 10.42.x.x)</span>`}}if(c.startsWith("echoscu")){const r=n.match(/-aet\s+(\S+)/i),i=n.match(/-aec\s+(\S+)/i),l=n.split(/\s+/),m=r?r[1]:l[1],t=i?i[1]:l[2],p=e.modalities.find(h=>h.callingAE===m);return!m||!t?{html:`<span class="term-warn">Usage: echoscu -aet &lt;CallingAE&gt; -aec &lt;CalledAE&gt; &lt;IP&gt; &lt;Port&gt;</span>
Example: echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104`}:p?p.calledAE===p.expectedCalledAE&&t===p.expectedCalledAE?(p.status="ONLINE",p.lastEcho="0x0000 OK (8ms via CLI)",a("CLI","INFO",`echoscu SUCCESS: ${m} -> ${t} [0x0000 · 8ms]`),d(),{html:`I: Requesting Association (${m} -> ${t})
I: Association Accepted (Max Send PDV: 16372)
I: Sending Echo Request (MsgID 1)
<span class="term-ok">I: Received Echo Response (Status: 0x0000 Success · 8ms)</span>
I: Releasing Association`}):(a("CLI","ERROR",`echoscu FAILED: ${m} -> ${t} (Config has "${p.calledAE}", expected "${p.expectedCalledAE}")`),{html:`I: Requesting Association (${m} -> ${t} @ ${p.ip}:${p.port})
<span class="term-err">E: Association Rejected (Reason 7: Called AE Title Not Recognized)</span>
<span class="term-warn">Hint: ${p.callingAE} currently targets "${p.calledAE}". Fix it in Modalities / AE Config to "${p.expectedCalledAE}".</span>`}):{html:`I: Requesting Association (${m} -> ${t})
<span class="term-err">E: Association Rejected — Calling AE Title "${m}" is not registered in PACS Modality Table.</span>`}}if(c.startsWith("findscu")){const r=e.hl7Channels.find(t=>t.id==="ch-orm");if(r&&r.status==="BLOCKED")return{html:`I: Querying MWL_BROKER_01 (10.42.4.25:105) via DICOM C-FIND...
<span class="term-err">E: 0 scheduled exams returned — MWL_BROKER_01 HL7 ORM channel is BLOCKED (${r.queued} orders queued)!</span>
<span class="term-warn">Hint: Open "HL7 & MWL Engine" tab and restart MWL_BROKER_01.</span>`};const i=n.split(/\s+/).find(t=>["CT","MR","DX","XA","US"].includes(t.toUpperCase())),l=e.risOrders.filter(t=>!i||t.modality===i.toUpperCase()),m=l.map(t=>`  ${t.accession.padEnd(11)} | ${t.mrn.padEnd(11)} | ${t.modality.padEnd(3)} | ${t.patient.padEnd(18)} | ${t.exam}`).join(`
`);return a("CLI","INFO",`findscu MWL query returned ${l.length} scheduled exam(s).`),{html:`I: Querying MWL_BROKER_01 (10.42.4.25:105) via DICOM C-FIND...
<span class="term-ok">I: Returned ${l.length} Modality Worklist entries:</span>
  ACCESSION   | MRN         | MOD | PATIENT            | EXAM
  ------------+-------------+-----+--------------------+------------------------------
${m||"  (No matching scheduled orders)"}`}}if(c.startsWith("storescu")){const r=n.split(/\s+/),i=r[1]||"CT_ER_01",l=r[2]||"PACS_PROD",m=e.modalities.find(p=>p.callingAE===i);if(!m||m.calledAE!==m.expectedCalledAE||l!==m.expectedCalledAE)return{html:`<span class="term-err">E: C-STORE Failed — Verify "${i}" is ONLINE and targets "${(m==null?void 0:m.expectedCalledAE)||"PACS_PROD"}".</span>`};const t=`ACC-${Math.floor(88600+Math.random()*300)}`;return e.studies.unshift({id:`ST-${Date.now()}`,accession:t,mrn:"MRN-901244",patient:"TEST, DICOM_PHANTOM",dob:"1980-01-01",sex:"O",modality:m.modality,department:m.modality==="XA"||m.modality==="US"?"Cardiology (CPACS)":"Radiology",description:`${m.modality} QA TEST STUDY (CLI STORESCU)`,seriesDesc:"QA PHANTOM AXIAL",images:16,priority:"ROUTINE",status:"UNREAD",aeSource:i,archive:"Tier-1 NVMe + VNA",priors:"No Prior",studyTime:new Date().toTimeString().slice(0,5)}),a("CLI","INFO",`storescu pushed ${t} from ${i} -> ${l} (16 instances).`),{html:`I: Sending DICOM C-STORE (${i} -> ${l})
<span class="term-ok">I: 16/16 instances stored & indexed as ${t} — now visible in Studies & Worklist!</span>`}}if(c==="hl7status")return{html:`<span class="term-ok">HL7 Interface Engine Channel Status:</span>
${e.hl7Channels.map(i=>`  ${i.name.padEnd(34)} | ${i.status.padEnd(8)} | Queued: ${String(i.queued).padEnd(3)} | ${i.lastAck}`).join(`
`)}`};if(c.startsWith("sql ")){const r=n.slice(4).replace(/^["']|["']$/g,"").trim(),i=r.toLowerCase();e.sqlAudited=!0,d();let l=[];if(i.includes("from exceptions"))return l=e.exceptions.map(t=>`${t.id.padEnd(7)} | ${t.sentAccession.padEnd(10)} | ${t.sentMrn.padEnd(11)} | ${t.modality.padEnd(3)} | ${t.reason}`),a("SQL","INFO",`Executed SQL query against exceptions (${l.length} rows).`),{html:`<span class="term-ok">SQL Result (${l.length} rows from exceptions):</span>
  ID      | SENT_ACC   | SENT_MRN    | MOD | REASON
  --------+------------+-------------+-----+-----------------------------------
${l.length?l.map(t=>"  "+t).join(`
`):"  (0 rows — Exception Queue is clear!)"}`};if(i.includes("from modalities"))return l=e.modalities.map(t=>`${t.callingAE.padEnd(13)} | ${t.calledAE.padEnd(11)} | ${t.ip.padEnd(12)} | ${String(t.port).padEnd(5)} | ${t.status}`),a("SQL","INFO",`Executed SQL query against modalities (${l.length} rows).`),{html:`<span class="term-ok">SQL Result (${l.length} rows from modalities):</span>
  CALLING_AE    | CALLED_AE   | IP           | PORT  | STATUS
  --------------+-------------+--------------+-------+--------
${l.map(t=>"  "+t).join(`
`)}`};let m=[...e.studies];return(i.includes("priority='stat'")||i.includes('priority="stat"'))&&(m=m.filter(t=>t.priority==="STAT")),(i.includes("status='unread'")||i.includes('status="unread"'))&&(m=m.filter(t=>t.status==="UNREAD")),(i.includes("modality='ct'")||i.includes('modality="ct"'))&&(m=m.filter(t=>t.modality==="CT")),(i.includes("cpacs")||i.includes("modality='xa'"))&&(m=m.filter(t=>t.department.includes("CPACS"))),l=m.map(t=>`  ${t.accession.padEnd(10)} | ${t.mrn.padEnd(11)} | ${t.modality.padEnd(3)} | ${t.priority.padEnd(7)} | ${t.status.padEnd(11)} | ${t.patient}`),a("SQL","INFO",`Executed SQL query: ${r} (${l.length} rows).`),{html:`<span class="term-ok">SQL Result (${l.length} rows from studies):</span>
  ACCESSION  | MRN         | MOD | PRIOR   | STATUS      | PATIENT
  -----------+-------------+-----+---------+-------------+-------------------
${l.length?l.join(`
`):"  (0 matching rows)"}`}}return{html:`<span class="term-err">Command not recognized: "${n}"</span>
Type <span class="term-ok">help</span> to see supported DICOM, HL7, and SQL commands.`}}function oe(){return`
    <div class="pane-header">
      <div>
        <h1>PACS Administrator I — Plain-English Process Guide &amp; Visual Playbook</h1>
        <p>No prior hospital jargon needed: master everyday analogies, the 6-stage patient journey, 6 real shift calls, Active Directory / HIPAA audits, and the 2:00 AM Downtime SOP.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn primary" href="./index.html#memory">🧠 Open 3D Memory Lab (Pipeline + 12 Flashcards)</a>
      </div>
    </div>

    <!-- Section 0: Plain-English Everyday Analogies -->
    <div class="card">
      <div class="card-head">
        <span>Start Here · PACS Terms Translated Into Everyday English</span>
        <span class="pill online">ZERO-JARGON CHEAT SHEET</span>
      </div>
      <div class="card-pad">
        <div class="detail-grid">
          <div class="kv-box">
            <div class="kv-k blue">PACS &amp; CPACS (THE PHOTO VAULT)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">Think of <strong>PACS</strong> like a hospital's private Google Photos for CT, MRI &amp; X-Ray. <strong>CPACS</strong> is the Cardiology version built for moving heart videos ("cine loops") &amp; ECG measurements.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k emerald">MRN vs. ACCESSION # (ACCOUNT vs. TRACKING #)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;"><strong>MRN</strong> is a patient's permanent lifetime account ID. <strong>Accession #</strong> is the <em>single tracking number</em> for one specific scan today. One MRN gets a new Accession # for every exam!</div>
          </div>
          <div class="kv-box">
            <div class="kv-k emerald">HL7 v2 vs. DICOM (RECEIPT vs. PHOTO)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;"><strong>HL7</strong> moves <em>text only</em> (orders <code>ORM</code>, patient info <code>ADT</code>, written reports <code>ORU</code>). <strong>DICOM</strong> is the <em>actual medical photo + shipping label</em> glued to every image slice.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k blue">AE TITLE (STRICT CALLER ID)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">Every scanner and server has a case-sensitive network name (e.g., <code>CT_ER_01</code> -&gt; <code>PACS_PROD</code>). Even one missing letter (<code>PACS_PRO</code>) makes PACS hang up the connection!</div>
          </div>
          <div class="kv-box">
            <div class="kv-k" style="color:#c4b5fd;">HANGING PROTOCOL (WORKSPACE PRESET)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">Just like saved <strong>Adobe Illustrator/Photoshop workspace layouts</strong>—rules that auto-arrange today's views and last year's prior scan across a doctor's dual monitors.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k amber">MODALITY WORKLIST &amp; EXCEPTION QUEUE</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;"><strong>MWL</strong> is the scanner's live order screen so techs tap a name instead of typing. If someone types a wrong Accession #, PACS safely quarantines the scan in the <strong>Exception Queue</strong>.</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Visual 1: End-to-End Hospital Imaging Pipeline Infographic -->
    <div class="card">
      <div class="card-head">
        <span>Visual 1 · The 6-Stage Hospital Imaging Workflow (Follow Jane Doe's ER Visit)</span>
        <span class="pill ct">END-TO-END INFOGRAPHIC</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        <div class="img-frame">
          <img src="./visuals/pacs_workflow_diagram.jpg" alt="Hospital RIS / PACS / CPACS End-to-End Workflow" />
        </div>

        <div class="kv-box" style="background:#0d1a2e;border-color:rgba(56,189,248,0.35);">
          <div class="kv-k blue">HOW TO EXPLAIN THIS IN AN INTERVIEW (30-SECOND VERSION)</div>
          <div class="kv-v" style="font-weight:400;margin-top:5px;line-height:1.6;">
            "An ER doctor places an order in <strong>Epic</strong>, which creates an <strong>Accession #</strong> and sends an <strong>HL7 ORM</strong> order to the <strong>Modality Worklist</strong>. The scanner tech selects the patient instead of typing manually, scans the patient, and pushes images via <strong>DICOM C-STORE</strong> to <strong>Enterprise PACS/CPACS</strong>. PACS matches the Accession #, pulls prior scans from the <strong>VNA</strong>, opens them on the doctor's Windows workstation using a <strong>Hanging Protocol</strong>, and once the doctor signs their dictation, an <strong>HL7 ORU</strong> message sends the final report straight back to Epic."
          </div>
        </div>
      </div>
    </div>

    <!-- Visual 2: HL7 vs DICOM & PACS vs CPACS -->
    <div class="card">
      <div class="card-head">
        <span>Visual 2 · HL7 v2 vs. DICOM &amp; Radiology PACS vs. Cardiology CPACS</span>
        <span class="pill cpacs">PROTOCOL COMPARISON</span>
      </div>
      <div class="card-pad">
        <div class="img-frame">
          <img src="./visuals/dicom_hl7_anatomy.svg" alt="HL7 v2 vs DICOM and Radiology PACS vs Cardiology CPACS" />
        </div>
      </div>
    </div>

    <!-- Visual 3: Daily PACS Admin Troubleshooting Cheat Sheet -->
    <div class="card">
      <div class="card-head">
        <span>Visual 3 · Daily PACS Admin Troubleshooting Cheat Sheet</span>
        <span class="pill stat">QUICK REFERENCE POSTER</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        <div class="img-frame">
          <img src="./visuals/pacs_troubleshooting_cheatsheet.svg" alt="Daily Hospital PACS Troubleshooting Cheat Sheet" />
        </div>
      </div>
    </div>

    <!-- Section 4: 6 Most Common Real-Shift Hospital Calls -->
    <div class="card">
      <div class="card-head">
        <span>Playbook · How to Handle the 6 Most Common Hospital Calls</span>
        <span class="pill stat">REAL-SHIFT RUNBOOK</span>
      </div>
      <div class="card-pad">
        <div class="hp-grid">
          <div class="kv-box" style="border-left:4px solid #38bdf8;">
            <div class="kv-k blue">CALL 1 · "THE SCANNER WON'T SEND IMAGES!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> The scanner and PACS stopped recognizing each other (usually right after a vendor update).<br />
              <strong>Your Fix:</strong> Run <code>ping</code> then <code>echoscu</code> (DICOM Ping). Check the 3 pillars—<strong>AE Title (exact!), IP, and Port (104 or 11112)</strong>—on both ends, fix the typo, re-test, and resend.<br />
              <strong class="red">Never reboot production PACS for 1 scanner!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #34d399;">
            <div class="kv-k emerald">CALL 2 · "MY PATIENT LIST IS BLANK ON THE SCANNER!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Orders aren't reaching the Modality Worklist.<br />
              <strong>Your Fix:</strong> If <em>1 patient</em> is missing, check if they were marked "Arrived" in Epic. If <em>all patients</em> are missing, open the <strong>HL7 &amp; MWL Engine</strong> tab, restart the blocked <code>ORM^O01</code> thread, and flush queued orders.<br />
              <strong class="red">Never tell techs to hand-type MRNs!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #fbbf24;">
            <div class="kv-k amber">CALL 3 · "WE DID THE X-RAY, BUT IT'S MISSING IN EPIC!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Someone mistyped the Accession # or MRN, so PACS safely locked the scan in quarantine.<br />
              <strong>Your Fix:</strong> Open the <strong>Exception Queue</strong>, compare the scan against the live Epic order, verify <strong>2 identifiers (Name + DOB)</strong>, and merge the corrected tag.<br />
              <strong class="red">Never delete images or re-scan the patient!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #a78bfa;">
            <div class="kv-k" style="color:#c4b5fd;">CALL 4 · "MY LAYOUT IS BROKEN / DICTATION WON'T SYNC!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> The doctor's saved screen layout rule stopped matching, or the dictation mic lost its Accession lock.<br />
              <strong>Your Fix:</strong> Open <strong>Hanging Protocols</strong>, fix the wildcard rule (e.g., <code>*CHEST*</code>), enable 24-month VNA prior prefetch, and reconnect Dictation Context Sync.<br />
              <strong class="emerald">Always give a quick workaround first if it's STAT!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #c084fc;">
            <div class="kv-k" style="color:#e9d5ff;">CALL 5 · "CATH LAB CINE LOOPS &amp; EF MISSING IN CUPID!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Cardiology CPACS runs on dedicated Port <code>11112</code> (<code>CPACS_CORE</code>) for multi-frame video cine loops + Structured Reports (SR).<br />
              <strong>Your Fix:</strong> Verify Cath Lab targets <code>CPACS_CORE:11112</code> (not Radiology Port 104), enable DICOM SR export, run <code>echoscu</code>, and resend cine runs.<br />
              <strong class="red">Never ask Cardiology to hand-type 28 measurements!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #fb7185;">
            <div class="kv-k" style="color:#fda4af;">CALL 6 · "WHO OPENED THIS VIP PATIENT'S CHART?"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Privacy Officer HIPAA audit request for unauthorized PHI snooping or stale terminated accounts.<br />
              <strong>Your Fix:</strong> Open <strong>Access &amp; HIPAA Audit</strong>, filter logs by MRN, verify care-team roles, disable unauthorized/terminated AD accounts immediately, and export CSV.<br />
              <strong class="red">Never alter audit logs or leave terminated accounts active!</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 5: Security/RBAC + 2:00 AM Downtime SOP -->
    <div class="split-grid">
      <div class="card">
        <div class="card-head">
          <span>Active Directory RBAC &amp; HIPAA Security Rule</span>
          <span class="pill online">ACCESS CONTROL</span>
        </div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box"><div class="kv-k blue">LEAST-PRIVILEGE RBAC</div><div class="kv-v" style="font-weight:400;">Radiologists sign ORU reports; Cardiologists get CPACS + Cupid SR; Technologists get MWL + QC Send ONLY (never study delete or PHI merge).</div></div>
          <div class="kv-box"><div class="kv-k amber">AD SYNC &amp; TERMINATED ACCOUNTS</div><div class="kv-v" style="font-weight:400;">Never share logins. Disable terminated traveling techs in Active Directory &amp; PACS immediately during daily security audits.</div></div>
          <div class="kv-box"><div class="kv-k emerald">VIP BREAK-GLASS &amp; AUDIT TRAIL</div><div class="kv-v" style="font-weight:400;">Every chart view is logged (User, Role, Workstation, MRN, Timestamp). Investigate anomalies, lock access, export CSV, escalate to Privacy Officer.</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <span>2:00 AM PACS Downtime &amp; Disaster Recovery SOP</span>
          <span class="pill stat">4-PHASE DR</span>
        </div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box"><div class="kv-k amber">PHASE 1 · LOCAL BUFFER &amp; PAPER REQS</div><div class="kv-v" style="font-weight:400;">Scanners store images on local SSDs while techs log Name, DOB, MRN &amp; Accession # on Downtime Paper Requisitions.</div></div>
          <div class="kv-box"><div class="kv-k blue">PHASE 2 · READ-ONLY VNA PRIORS</div><div class="kv-v" style="font-weight:400;">Doctors review historical priors via the Read-Only Cloud VNA / DR viewer while STAT ER scans route locally or to backup teleradiology.</div></div>
          <div class="kv-box"><div class="kv-k emerald">PHASES 3–4 · STAT-FIRST BACKFILL &amp; 100% PARITY</div><div class="kv-v" style="font-weight:400;">Once PACS Core passes C-ECHO, backfill <strong>STAT ER / Cath FIRST</strong>, Routine SECOND, reconcile paper reqs, and confirm 100% study-count parity.</div></div>
        </div>
      </div>
    </div>

    <!-- Section 6: What Your Actual Day Looks Like + Key Commands -->
    <div class="split-grid">
      <div class="card">
        <div class="card-head"><span>What Your Actual Day Looks Like (PACS Admin I)</span></div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box"><div class="kv-k emerald">7:30 AM · MORNING HEALTH CHECK</div><div class="kv-v" style="font-weight:400;">Clear overnight Exception Queue typos, confirm HL7 queues are at 0, check Tier-1 storage &amp; Cloud VNA sync.</div></div>
          <div class="kv-box"><div class="kv-k blue">9:00 AM · SCANNERS &amp; TECH SUPPORT</div><div class="kv-v" style="font-weight:400;">Troubleshoot CT/MRI/X-Ray/Cath connectivity, onboard new ultrasound/portable units, verify C-ECHO &amp; MWL.</div></div>
          <div class="kv-box"><div class="kv-k" style="color:#c4b5fd;">11:00 AM · RADIOLOGIST &amp; CARDIOLOGY SUPPORT</div><div class="kv-v" style="font-weight:400;">Tune Hanging Protocols, Exam Filters, prior prefetch rules, CPACS cine/SR, and PowerScribe dictation sync on Windows PCs.</div></div>
          <div class="kv-box"><div class="kv-k amber">2:00 PM · WORKSTATIONS, HIPAA &amp; STAFF TRAINING</div><div class="kv-v" style="font-weight:400;">Deploy Windows reading stations, verify Barco GSDF calibration, audit AD/HIPAA logs, and coach staff on clean MWL workflows (English &amp; Spanish!).</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><span>The Top Windows Commands &amp; DICOM Tags to Memorize</span></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Tag / Command</th><th>Plain-English Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono blue">(0008,0050)</td><td><strong>Accession #</strong> — Single-exam tracking # linking scan to Epic.</td></tr>
              <tr><td class="mono blue">(0010,0020)</td><td><strong>Patient MRN</strong> — Lifetime patient ID linking old VNA priors.</td></tr>
              <tr><td class="mono blue">(0008,103E)</td><td><strong>SeriesDescription</strong> — Text label used by Hanging Protocols.</td></tr>
              <tr><td class="mono emerald">echoscu</td><td><strong>DICOM Ping</strong> — Tests AE Title, IP &amp; Port handshake (104 / 11112).</td></tr>
              <tr><td class="mono emerald">findscu -mwl</td><td><strong>Worklist Test</strong> — Checks if MWL Broker returns scheduled patients.</td></tr>
              <tr><td class="mono emerald">dcmdump</td><td><strong>Tag Inspector</strong> — Prints raw DICOM header tags from any .dcm file.</td></tr>
              <tr><td class="mono emerald">sql SELECT ...</td><td><strong>Database Audit</strong> — Finds STAT exams, stuck queues, or HIPAA logs.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `}const re=[{id:"oc-1",time:"02:14 AM",priority:"STAT TRAUMA",caller:"ER Charge Nurse & CT Tech (Rancho Mirage ER)",message:'PAGE: "Trauma Code CT Chest/Abd/Pelvis finished 6 minutes ago on CT_ER_01. Nothing is showing up in PACS for the overnight teleradiologist! Patient is unstable."',choices:[{text:"1) Give immediate workaround (have tech verify local viewer / push backup route to CT_ER_02 or secondary router), then VPN in to run echoscu & check AE Title/storage.",correct:!0,feedback:"Text-book On-Call PACS Admin response! In a STAT trauma, patient safety comes first: ensure the ER physician/radiologist isn’t blocked while you immediately isolate connectivity over VPN via C-ECHO, check send queues, and verify PACS Tier-1 storage."},{text:"Tell the ER to wait until 7:30 AM when the day-shift PACS team arrives.",correct:!1,feedback:"Never defer a STAT ER trauma page! On-call PACS Admins triage life-critical ER, Trauma, Stroke, and Cath Lab pages immediately over VPN."},{text:"Reboot the entire hospital PACS server cluster right away over VPN.",correct:!1,feedback:"Dangerous! Rebooting production PACS knocks all overnight ER, ICU, and teleradiology reading offline hospital-wide. Always isolate the single scanner first."}]},{id:"oc-2",time:"03:40 AM",priority:"STAT STEMI (CPACS)",caller:"On-Call Interventional Cardiologist (Cath Lab 01)",message:'PAGE: "Emergency STEMI Cath Lab case — my coronary angiogram cine loops are stuttering/freezing on CARD-WS-003 and Echo measurements aren’t flowing into Epic Cupid!"',choices:[{text:"Check CARD-WS-003 network link/local cache & verify CPACS_CORE (Port 11112) + DICOM SR / HL7 Cupid channel health; direct doctor to adjacent Cath workstation if needed.",correct:!0,feedback:"Spot on! Cardiology CPACS cine loops require high bandwidth and clean local workstation caching, while measurements rely on DICOM Structured Reports (SR) + the Epic Cupid HL7 channel. Offering an adjacent station keeps STEMI care moving."},{text:"Tell the cardiologist to convert the cine video to a static JPEG screenshot.",correct:!1,feedback:"Never degrade diagnostic medical imaging! Cardiologists need full-framerate lossless DICOM XA cine loops to evaluate coronary arteries."},{text:"Disable the hospital firewall completely so video streams faster.",correct:!1,feedback:"Major HIPAA & cybersecurity violation! Check workstation NIC/cache, QoS, and CPACS router services without compromising security."}]},{id:"oc-3",time:"04:55 AM",priority:"STAT STROKE REPORT",caller:"ER Attending Physician",message:'PAGE: "The radiologist called me with a verbal read and signed Jane Doe’s CT Head report 12 minutes ago, but Epic Radiant still shows the order as In Progress with no report!"',choices:[{text:"Verify the report is Signed/Final (not Draft) in Dictation, then inspect the HL7 ORU^R01 outbound channel in the Interface Engine for stalled ACKs or mismatched Accession #.",correct:!0,feedback:"Exact right workflow! Signed reports travel from dictation to Epic Radiant via HL7 ORU^R01. Checking Final status + the ORU queue immediately pinpoints whether it’s a draft report, stalled MLLP thread, or Accession mismatch."},{text:"Ask the CT technologist to re-scan the patient so a new report generates.",correct:!1,feedback:"Never repeat radiation when the scan is already completed and interpreted! This is purely an HL7 ORU^R01 reporting interface issue."},{text:"Reinstall Barco monitor drivers on the radiologist’s PC.",correct:!1,feedback:"Display drivers don’t affect HL7 report transmission from Dictation to Epic Radiant."}]}],P=[{cat:"HL7 vs. DICOM",q:"Which statement accurately describes the difference between HL7 v2 and DICOM in a hospital?",opts:["HL7 carries clinical text workflows (ADT demographics, ORM orders, ORU reports); DICOM carries medical images, scanner worklists (MWL), and image metadata tags.","DICOM carries written physician reports; HL7 carries CT and MRI pixel data.","HL7 is only used in Cardiology, while DICOM is only used in Radiology."],ans:0,why:"HL7 = clinical text (ADT/ORM/ORU). DICOM = medical images, worklists (C-FIND), and transfers (C-STORE/C-ECHO)."},{cat:"DICOM Networking",q:"What 3 configuration parameters MUST match identically on both a scanner and PACS for DICOM C-STORE to succeed?",opts:["Windows Username, Monitor Resolution, and Printer IP","AE Title (case-sensitive), IP Address, and TCP Port (e.g., 104 or 11112)","Patient DOB, Accession Number, and Study Date"],ans:1,why:"The 3 DICOM pillars are Calling/Called AE Title (exact & case-sensitive), static IP address, and TCP Port."},{cat:"DICOM Commands",q:"A CT scanner fails to send images after a vendor software update. What is the fastest first diagnostic command?",opts:["DICOM C-ECHO (echoscu) to test the DICOM association handshake","HL7 ADT^A40 patient merge","Reformatting the scanner hard drive"],ans:0,why:'C-ECHO ("DICOM Ping") immediately confirms whether TCP/IP, Port, and AE Titles are accepted (`0x0000`) or rejected (`Reason 7`).'},{cat:"Identifiers",q:"What is the difference between a Patient MRN and an Accession Number?",opts:["MRN is permanent for the patient’s lifetime; Accession # is unique to one specific imaging exam/order.","Accession # stays the same for life; MRN changes on every scan.","They are two names for the exact same number."],ans:0,why:"One patient (1 MRN) receives a brand-new Accession # for every single imaging order so Epic and PACS can track each exam."},{cat:"Modality Worklist",q:"Why is DICOM Modality Worklist (MWL / C-FIND) critical to hospital PACS operations?",opts:["It increases X-Ray radiation dose for clearer pictures.","It populates scheduled patient demographics straight onto the scanner console, preventing manual MRN/Accession typos.","It replaces the need for a VNA archive."],ans:1,why:"MWL eliminates hand-typing demographics at the scanner, which is the #1 cause of Exception Queue and wrong-patient errors."},{cat:"Patient Safety",q:"An ICU portable X-Ray arrives in the PACS Exception Queue with a mistyped Accession #. What must you verify BEFORE reconciling/merging it?",opts:["Only the room number","At least two patient identifiers (e.g., Patient Name + DOB) verified against the live RIS order / technologist","Nothing — auto-merge it to the newest order in RIS"],ans:1,why:"Always confirm two patient identifiers (Name + DOB) before modifying DICOM metadata to prevent wrong-patient chart contamination (HIPAA & patient safety)."},{cat:"Cardiology CPACS",q:"How does Cardiology CPACS (paired with Epic Cupid) differ from standard Radiology PACS (paired with Epic Radiant)?",opts:['Cardiology heavily relies on multi-frame motion video ("cine loops") from Cath/Echo plus DICOM Structured Reports (SR) for hemodynamic & EF measurements.',"Cardiology CPACS does not use DICOM.","Cardiology never stores prior studies."],ans:0,why:"CPACS handles high-bandwidth multi-frame XA/US cine loops and DICOM SR measurements that auto-populate Cardiology IS reports."},{cat:"Hanging Protocols",q:"A radiologist says CT Chest studies suddenly stopped opening in their 2x2 Hanging Protocol after a scanner protocol rename. Which DICOM tag should you inspect?",opts:["(0008,103E) SeriesDescription (and BodyPartExamined)","(0010,0040) PatientSex","The router MAC address"],ans:0,why:"Hanging Protocols match against SeriesDescription / BodyPart tags; using wildcards like `*CHEST*` prevents brittle exact-match breaks."},{cat:"HL7 Reporting",q:"Which HL7 v2 message type carries a finalized, signed radiologist or cardiologist report back into Epic?",opts:["ADT^A08","ORM^O01","ORU^R01"],ans:2,why:"ADT = Demographics, ORM = Order, ORU = Observation Result (Final Report)."},{cat:"Archive & VNA",q:"What is the purpose of a Vendor Neutral Archive (VNA) like Philips HealthSuite Cloud VNA?",opts:["Long-term standardized DICOM storage across departments (Radiology, Cardiology, etc.) supporting 7+ yr retention, disaster recovery, and enterprise EHR viewing.","Editing hospital payroll.","Replacing TCP/IP networking."],ans:0,why:"VNAs decouple long-term imaging data from a single PACS vendor, enabling enterprise-wide viewing, cloud scalability, and prior prefetching."},{cat:"Windows Workstations",q:"What OS do hospital diagnostic reading workstations typically run, and what does DICOM GSDF refer to?",opts:["Windows Enterprise PCs; GSDF is the Grayscale Standard Display Function used to calibrate medical monitors so subtle pathology looks consistent.","Chromebooks; GSDF is a billing code.","iOS tablets; GSDF is an HL7 order segment."],ans:0,why:"Radiologists read on Windows Enterprise workstations with high-spec GPUs and GSDF-calibrated medical displays (Barco/EIZO)."},{cat:"Study Split / Merge",q:"An ER trauma CT Chest + Abdomen arrived combined under ONE Accession #, but Epic has TWO separate orders (CT Chest and CT Abdomen). What PACS Admin workflow fixes this?",opts:["Perform a Study Split in PACS — splitting the abdomen series into a new study linked to the CT Abdomen Accession # while keeping chest series on the CT Chest Accession #.","Delete the abdomen slices so only the chest gets read.","Ask the ER doctor to cancel the abdomen order."],ans:0,why:"Study Splitting & Merging is a core daily PACS Admin I workflow ensuring every ordered exam has its exact matching anatomical series for accurate interpretation and billing."},{cat:"User Access & RBAC",q:"An HR offboarding alert shows a traveling CT technologist left the hospital 2 days ago, yet their PACS account is still ACTIVE. What is the correct HIPAA-compliant action?",opts:["Disable/deprovision their PACS account immediately and verify Active Directory group sync so terminated staff cannot access PHI.","Leave it active in case they return next year.","Share their login with the next traveling tech."],ans:0,why:"Prompt offboarding via Active Directory / RBAC and prohibiting shared logins are mandatory HIPAA Security Rule safeguards."},{cat:"HIPAA Audit",q:'The Hospital Privacy Officer asks: "Who opened this VIP patient’s CT scan last night?" How do you investigate?',opts:["Query the PACS HIPAA Access Audit Log by Patient MRN, cross-check each user’s role and active clinical relationship, flag unauthorized snooping, lock the account if needed, and export the audit trail.","Ask around the break room who looked at it.","Delete the audit log so nobody gets in trouble."],ans:0,why:"Every chart view, export, and Break-the-Glass override is logged for HIPAA audits. Unauthorized VIP snooping must be escalated immediately to the Privacy Officer."},{cat:"Downtime & DR",q:"Primary PACS goes completely offline at 2:00 AM. How does the hospital keep scanning safely, and in what order do you backfill exams once PACS recovers?",opts:["Scanners buffer images locally + use Downtime Paper Requisitions & Read-Only VNA viewer for priors; on recovery, backfill STAT ER/Trauma & Cath Lab studies FIRST, then Routine exams, and verify 100% study-count parity.","Stop all ER trauma CT scans until 8:00 AM.","Flush every scanner simultaneously at maximum speed and skip reconciling paper requisitions."],ans:0,why:"Controlled downtime keeps patient care moving safely; STAT-first backfill prevents DICOM router saturation, and parity audits confirm zero lost exams."}];function W(s,e,{logAudit:a,onStateChange:d}){var m;const n=e.oncallSolved||{},c=e.examAnswers||{},r=Object.keys(c).length,i=Object.entries(c).filter(([t,p])=>P[Number(t)].ans===p).length,l=r>0?Math.round(i/P.length*100):0;s.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>2:00 AM On-Call Pager Drill &amp; PACS Admin I Readiness Exam</h1>
        <p>Eisenhower Health requires on-call rotations and Year-1 certification readiness. Drill realistic after-hours STAT pages and test your score across all 12 core competencies.</p>
      </div>
      <div class="toolbar">
        <span class="pill ${i>=12?"online":"ct"}">EXAM SCORE: ${i} / ${P.length} (${l}%)</span>
        <button class="small-btn" id="btn-reset-exam">↺ Retake Exam</button>
      </div>
    </div>

    <!-- Section 1: 2:00 AM On-Call Pager Simulator -->
    <div class="card">
      <div class="card-head">
        <span>📟 Part 1 · 2:00 AM On-Call Pager Triage Simulator (${Object.values(n).filter(Boolean).length} / 3 Resolved)</span>
        <span class="pill stat">ON-CALL ROTATION PREP</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        ${re.map((t,p)=>{const v=!!n[t.id],h=p%t.choices.length,A=t.choices.map((g,u)=>t.choices[(u+h)%t.choices.length]);return`
            <div class="kv-box" style="border-left:4px solid ${v?"#34d399":"#fb7185"};display:flex;flex-direction:column;gap:9px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div>
                  <span class="pill ${v?"online":"stat"}">${t.time} · ${t.priority}</span>
                  <strong style="margin-left:8px;">${t.caller}</strong>
                </div>
                ${v?'<span class="emerald mono" style="font-weight:700;">✓ TRIAGED SAFELY</span>':""}
              </div>
              <p style="font-style:italic;color:#f1f5f9;">${t.message}</p>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${A.map((g,u)=>`
                  <button class="oc-choice-btn" data-pid="${t.id}" data-cidx="${u}" data-ok="${g.correct?"1":"0"}" data-fb="${g.feedback.replace(/"/g,"&quot;")}">
                    ${g.text}
                  </button>`).join("")}
              </div>
              <div class="oc-fb hidden" id="oc-fb-${t.id}"></div>
            </div>`}).join("")}
      </div>
    </div>

    <!-- Section 2: 15-Question Scored PACS Admin I Readiness Exam -->
    <div class="card">
      <div class="card-head">
        <span>🎓 Part 2 · 15-Question PACS Administrator I Readiness Exam</span>
        <span class="pill ${i>=12?"online":"unread"}">${r} / ${P.length} Answered</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        ${P.map((t,p)=>{const v=c[p],h=v!==void 0;return`
            <div class="kv-box" style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="kv-k blue">Q${p+1} · ${t.cat.toUpperCase()}</span>
                ${h?`<span class="pill ${v===t.ans?"online":"stat"}">${v===t.ans?"✓ CORRECT":"✕ REVIEW"}</span>`:""}
              </div>
              <div style="font-weight:700;color:#ffffff;">${t.q}</div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${t.opts.map((A,g)=>{let u="oc-choice-btn";return h&&(g===t.ans?u+=" right":g===v&&(u+=" wrong")),`<button class="${u} exam-opt" data-qidx="${p}" data-oidx="${g}">${A}</button>`}).join("")}
              </div>
              ${h?`<div class="oc-fb ${v===t.ans?"right":"wrong"}">${v===t.ans?"✓ ":"✕ "}${t.why}</div>`:""}
            </div>`}).join("")}
      </div>
    </div>
  `,s.querySelectorAll(".oc-choice-btn[data-pid]").forEach(t=>{t.addEventListener("click",()=>{const p=t.dataset.pid,v=t.dataset.ok==="1",h=document.getElementById(`oc-fb-${p}`);h.classList.remove("hidden","right","wrong"),h.classList.add(v?"right":"wrong"),h.textContent=`${v?"✓ ":"✕ "}${t.dataset.fb}`,v?(e.oncallSolved[p]=!0,a("ONCALL","INFO",`Resolved ${p.toUpperCase()} after-hours on-call triage safely.`),d()):a("ONCALL","WARN",`On-call triage warning on ${p.toUpperCase()} — review patient-safety protocol.`)})}),s.querySelectorAll(".exam-opt").forEach(t=>{t.addEventListener("click",()=>{const p=Number(t.dataset.qidx),v=Number(t.dataset.oidx);e.examAnswers[p]=v,d(),W(s,e,{logAudit:a,onStateChange:d})})}),(m=document.getElementById("btn-reset-exam"))==null||m.addEventListener("click",()=>{e.examAnswers={},e.oncallSolved={},d(),W(s,e,{logAudit:a,onStateChange:d})})}const B={Radiologist:{adGroup:"SG_PACS_RADIOLOGISTS",perms:"Diagnostic View, Hanging Protocols, Sign Reports (ORU), Prior Prefetch"},Cardiologist:{adGroup:"SG_CPACS_CARDIOLOGY",perms:"CPACS Cine View, DICOM SR Measurements, Sign Cardiology Reports (Cupid)"},"Imaging Technologist":{adGroup:"SG_RAD_TECHNOLOGISTS",perms:"MWL Query, Modality QA/Upload, Limited View (NO Sign Report, NO Delete)"},"ER Referring Physician":{adGroup:"SG_CLINICAL_VIEW_ONLY",perms:"Read-Only Enterprise EHR Viewer (NO Diagnostic Editing, NO Admin)"},"PACS Administrator":{adGroup:"SG_IS_PACS_ADMINS",perms:"Modality Config, Exception Queue Merge/Split, HL7 Monitor, HIPAA Audits"}};function N(s,e,{logAudit:a,openModal:d,closeModal:n,onStateChange:c}){const r=e._hipaaSearch||"",i=e.hipaaAudit.filter(t=>{const p=r.toLowerCase().trim();return p?`${t.time} ${t.user} ${t.role} ${t.mrn} ${t.patient} ${t.action} ${t.workstation} ${t.note}`.toLowerCase().includes(p):!0}),l=e.users.filter(t=>t.hrStatus==="TERMINATED"&&t.pacsStatus==="ACTIVE").length,m=e.hipaaAudit.filter(t=>t.suspicious&&!t.escalated).length;s.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>User Access Management (AD / RBAC) &amp; HIPAA Audit Center</h1>
        <p>Provision/deprovision Active Directory-synced clinical accounts using least-privilege RBAC and investigate unauthorized VIP chart access ("Who opened this VIP patient's chart?").</p>
      </div>
      <div class="toolbar">
        <button class="btn" id="btn-sync-ad">↻ Sync Active Directory</button>
        <button class="btn primary" id="btn-provision-user">+ Provision Clinical User</button>
      </div>
    </div>

    <!-- Section 1: Active Directory & RBAC User Directory -->
    <div class="card">
      <div class="card-head">
        <span>Active Directory / PACS Role-Based Access Control (RBAC) Directory</span>
        <span class="pill ${l>0?"error":"online"}">${l>0?`${l} STALE TERMINATED ACCOUNT`:"AD SYNC COMPLIANT"}</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Username / Name</th>
              <th>Role &amp; AD Group</th>
              <th>Least-Privilege Permissions</th>
              <th>HR / AD Status</th>
              <th>PACS Access</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${e.users.map(t=>{const p=t.hrStatus==="TERMINATED"&&t.pacsStatus==="ACTIVE";return`
                <tr class="${p?"selected":""}">
                  <td><strong>${t.fullName}</strong><br /><span class="mono muted" style="font-size:12.5px;">${t.username} · ${t.dept}</span></td>
                  <td><span class="pill ct">${t.role}</span><br /><span class="mono muted" style="font-size:12px;">${t.adGroup}</span></td>
                  <td style="font-size:13px;color:var(--text-dim);">${t.perms}</td>
                  <td><span class="pill ${t.hrStatus==="TERMINATED"?"error":"online"}">${t.hrStatus}</span></td>
                  <td><span class="pill ${t.pacsStatus==="ACTIVE"?p?"error":"online":"unread"}">${t.pacsStatus}</span></td>
                  <td>
                    ${t.pacsStatus==="ACTIVE"?`<button class="small-btn ${p?"primary":""} btn-toggle-user" data-uid="${t.id}">🔒 Disable Account</button>`:`<button class="small-btn btn-toggle-user" data-uid="${t.id}">Re-Enable</button>`}
                  </td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Section 2: HIPAA VIP Patient Access Audit ("Who opened this VIP patient's chart?") -->
    <div class="card">
      <div class="card-head">
        <span>HIPAA Access &amp; Break-the-Glass Audit Log</span>
        <div class="toolbar">
          <span class="pill ${m>0?"error":"online"}">${m>0?`${m} UNREVIEWED VIP ANOMALY`:"ALL ANOMALIES ESCALATED"}</span>
          <button class="small-btn" id="btn-filter-vip">🔍 Filter VIP (MRN-990011)</button>
          <button class="small-btn primary" id="btn-export-hipaa">⬇ Export HIPAA Audit CSV</button>
        </div>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <input type="search" id="inp-hipaa-search" placeholder="Search by Patient MRN (e.g., MRN-990011), Username, Role, or Action..." value="${r}" style="flex:1;min-width:260px;" />
          <span class="muted" style="font-size:13px;">HIPAA Rule: Only care-team members with an active clinical relationship may open a patient's imaging chart.</span>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User / Role</th>
                <th>Patient / MRN</th>
                <th>Action / Workstation</th>
                <th>Clinical Justification</th>
                <th>Audit Decision</th>
              </tr>
            </thead>
            <tbody>
              ${i.map(t=>`
                <tr class="${t.suspicious&&!t.escalated?"selected":""}">
                  <td class="mono muted">${t.time}</td>
                  <td><strong>${t.user}</strong><br /><span class="muted" style="font-size:12.5px;">${t.role}</span></td>
                  <td><strong>${t.patient}</strong><br /><span class="mono ${t.vip?"amber":"blue"}" style="font-size:12.5px;">${t.mrn}${t.vip?" · VIP":""}</span></td>
                  <td><span class="pill ${t.suspicious?"error":"ct"}">${t.action}</span><br /><span class="mono muted" style="font-size:12px;">${t.workstation}</span></td>
                  <td style="font-size:13px;color:${t.suspicious?"#fecdd3":"var(--text-dim)"};">${t.note}</td>
                  <td>
                    ${t.suspicious?t.escalated?'<span class="pill online">✓ LOCKED &amp; ESCALATED</span>':`<button class="small-btn primary btn-escalate-hipaa" data-evid="${t.id}">🚩 Lock &amp; Report to Privacy Officer</button>`:'<span class="pill online">AUTHORIZED</span>'}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,document.getElementById("inp-hipaa-search").addEventListener("input",t=>{e._hipaaSearch=t.target.value,N(s,e,{logAudit:a,openModal:d,closeModal:n,onStateChange:c})}),document.getElementById("btn-filter-vip").addEventListener("click",()=>{e._hipaaSearch="MRN-990011",N(s,e,{logAudit:a,openModal:d,closeModal:n,onStateChange:c})}),document.getElementById("btn-sync-ad").addEventListener("click",()=>{a("AD-SYNC","INFO","Polled Active Directory LDAP (emc.local) — verified security group memberships; 1 terminated HR account flagged.")}),document.getElementById("btn-export-hipaa").addEventListener("click",()=>{const p=[["Timestamp","Username","Role","Patient","MRN","VIP","Action","Workstation","Justification","Escalated"].join(","),...i.map(g=>[g.time,g.user,g.role,g.patient,g.mrn,g.vip?"YES":"NO",g.action,g.workstation,g.note,g.escalated?"YES":"NO"].map(u=>`"${String(u).replace(/"/g,'""')}"`).join(","))],v=new Blob([p.join(`
`)],{type:"text/csv;charset=utf-8;"}),h=URL.createObjectURL(v),A=document.createElement("a");A.href=h,A.download=`Eisenhower_HIPAA_PACS_Audit_${new Date().toISOString().slice(0,10)}.csv`,A.click(),URL.revokeObjectURL(h),a("HIPAA","INFO",`Exported HIPAA Access Audit CSV (${i.length} records) for Privacy Officer.`)}),s.querySelectorAll(".btn-toggle-user").forEach(t=>{t.addEventListener("click",()=>{const p=e.users.find(v=>v.id===t.dataset.uid);p&&(p.pacsStatus=p.pacsStatus==="ACTIVE"?"DISABLED":"ACTIVE",a("AD/RBAC","INFO",`${p.pacsStatus==="DISABLED"?"Disabled":"Re-enabled"} PACS account ${p.username} (${p.fullName} · ${p.adGroup}).`),c(),N(s,e,{logAudit:a,openModal:d,closeModal:n,onStateChange:c}))})}),s.querySelectorAll(".btn-escalate-hipaa").forEach(t=>{t.addEventListener("click",()=>{const p=e.hipaaAudit.find(h=>h.id===t.dataset.evid);if(!p)return;p.escalated=!0;const v=e.users.find(h=>h.username===p.user);v&&(v.pacsStatus="LOCKED (HIPAA)"),a("HIPAA","WARN",`Locked account ${p.user} & filed HIPAA Privacy Incident for unauthorized VIP chart view (${p.mrn}).`),c(),N(s,e,{logAudit:a,openModal:d,closeModal:n,onStateChange:c})})}),document.getElementById("btn-provision-user").addEventListener("click",()=>{d(`
      <div class="modal-head">
        <h2>+ Provision Clinical PACS Account (Active Directory + RBAC)</h2>
        <button class="small-btn" id="m-close">✕</button>
      </div>
      <div class="modal-body">
        <p class="muted">Follow <strong>Least-Privilege RBAC</strong>: assign only the Active Directory group matching the clinician's job function (never grant Admin or Report Signing to technologists or view-only staff).</p>
        <div class="form-grid">
          <label class="form-field">
            <span>Full Name</span>
            <input type="text" id="nu-name" value="Dr. Elena Morales" />
          </label>
          <label class="form-field">
            <span>AD Username</span>
            <input type="text" id="nu-user" class="mono" value="e.morales" />
          </label>
          <label class="form-field">
            <span>Department</span>
            <input type="text" id="nu-dept" value="Cardiology (CPACS)" />
          </label>
          <label class="form-field">
            <span>RBAC Clinical Role</span>
            <select id="nu-role">
              ${Object.keys(B).map(h=>`<option value="${h}" ${h==="Cardiologist"?"selected":""}>${h}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="kv-box" id="nu-preview"></div>
      </div>
      <div class="modal-foot">
        <button class="btn" id="m-cancel">Cancel</button>
        <button class="btn primary" id="m-save-user">✓ Provision &amp; Sync to AD</button>
      </div>
    `);const t=document.getElementById("nu-role"),p=document.getElementById("nu-preview"),v=()=>{const h=B[t.value];p.innerHTML=`<div class="kv-k emerald">AUTO-ASSIGNED AD GROUP: ${h.adGroup}</div><div class="kv-v" style="font-weight:400;">${h.perms}</div>`};v(),t.addEventListener("change",v),document.getElementById("m-close").onclick=n,document.getElementById("m-cancel").onclick=n,document.getElementById("m-save-user").onclick=()=>{const h=document.getElementById("nu-name").value.trim(),A=document.getElementById("nu-user").value.trim(),g=document.getElementById("nu-dept").value.trim(),u=t.value,C=B[u];!h||!A||(e.users.unshift({id:`usr-${Date.now()}`,username:A,fullName:h,dept:g,role:u,adGroup:C.adGroup,perms:C.perms,hrStatus:"ACTIVE",pacsStatus:"ACTIVE"}),a("AD/RBAC","INFO",`Provisioned ${A} (${h}) into ${C.adGroup} with least-privilege ${u} permissions.`),n(),c(),N(s,e,{logAudit:a,openModal:d,closeModal:n,onStateChange:c}))}})}function O(s,e,{logAudit:a,onStateChange:d}){var m,t,p,v,h,A,g;const n=e.downtime,c=[{step:0,label:"Standby (Normal)"},{step:1,label:"Phase 1 · Declare & Notify"},{step:2,label:"Phase 2 · Local Buffer & DR Viewer"},{step:3,label:"Phase 3 · Failover & STAT Backfill"},{step:4,label:"Phase 4 · Parity Reconciliation"}],r=n.buffers.reduce((u,C)=>u+C.buffered,0),i=n.buffers.reduce((u,C)=>u+C.ingested,0),l=n.buffers.reduce((u,C)=>u+C.total,0);s.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>2:00 AM PACS Downtime &amp; Disaster Recovery (DR) Simulator</h1>
        <p>Practice the complete end-to-end hospital downtime procedure: declaring Code Gray, local scanner buffering, Cloud VNA read-only continuity, STAT-first backfill, and post-downtime study parity audits.</p>
      </div>
      <div class="toolbar">
        ${n.phase===0?'<button class="btn danger" id="btn-trigger-outage">🚨 Simulate 2:00 AM PACS Cluster Outage</button>':'<button class="btn" id="btn-reset-dt">↺ Reset Downtime Drill</button>'}
      </div>
    </div>

    <!-- 4-Phase Visual Progress Bar -->
    <div class="card">
      <div class="card-head">
        <span>Downtime Procedure Timeline</span>
        <span class="pill ${n.completed?"online":n.phase>0?"error":"ct"}">
          ${n.completed?"✓ DR RECOVERY & PARITY VERIFIED":n.phase===0?"ALL CLUSTERS ONLINE":`CODE GRAY · PHASE ${n.phase} OF 4`}
        </span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
          ${c.slice(1).map(u=>{const C=n.phase>u.step||n.completed,I=n.phase===u.step&&!n.completed;return`
                <div class="kv-box" style="border-color:${C?"#34d399":I?"#fb7185":"var(--border)"};background:${C?"rgba(16,185,129,0.1)":I?"rgba(244,63,94,0.14)":"var(--surface-2)"};">
                  <div class="kv-k ${C?"emerald":I?"red":""}">${C?"✓ DONE":I?"● ACTIVE":"PENDING"}</div>
                  <div class="kv-v" style="font-size:13px;">${u.label}</div>
                </div>`}).join("")}
        </div>

        <!-- Live Phase Action Card -->
        ${de(n,r,i,l)}
      </div>
    </div>

    <!-- Modality Local Buffer & Backfill Parity Table -->
    <div class="split-grid">
      <div class="card">
        <div class="card-head">
          <span>Modality Local Storage Buffers &amp; Backfill Parity</span>
          <span class="mono ${r>0?"amber":"emerald"}">${i} / ${l} Synced</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Scanner AE</th>
                <th>Priority</th>
                <th>Held Locally</th>
                <th>Ingested to PACS</th>
                <th>VNA Replicated</th>
              </tr>
            </thead>
            <tbody>
              ${n.buffers.map(u=>`
                <tr>
                  <td class="mono blue"><strong>${u.ae}</strong></td>
                  <td><span class="pill ${u.priority==="STAT"?"stat":"routine"}">${u.priority}</span></td>
                  <td class="mono ${u.buffered>0?"amber":"emerald"}"><strong>${u.buffered} exams</strong></td>
                  <td class="mono">${u.ingested} / ${u.total}</td>
                  <td><span class="pill ${u.replicated?"online":"unread"}">${u.replicated?"100% VNA ✓":"PENDING"}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Backup & Disaster Recovery Architecture Reference -->
      <div class="card">
        <div class="card-head"><span>Hospital Backup &amp; Disaster Recovery (DR) Architecture</span></div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box">
            <div class="kv-k blue">RTO &amp; RPO TARGETS (INTERVIEW ESSENTIALS)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">
              • <strong>RTO (Recovery Time Objective):</strong> Max allowed downtime before PACS/DR must be usable (typically <strong>&lt; 30–60 min</strong> for ER imaging).<br />
              • <strong>RPO (Recovery Point Objective):</strong> Max allowed data loss (<strong>Near-Zero</strong> via synchronous SAN mirror + Cloud VNA replication).
            </div>
          </div>
          <div class="kv-box">
            <div class="kv-k emerald">3-TIER MEDICAL IMAGING BACKUP STRATEGY</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">
              1. <strong>Tier-1 Local NVMe Cache:</strong> Sub-second reading for active 90-day studies.<br />
              2. <strong>Tier-2 Hot Standby / DR Cluster:</strong> Secondary data center mirror for rapid failover.<br />
              3. <strong>Tier-3 Geo-Redundant Cloud VNA:</strong> Immutable 7+ yr HIPAA archive &amp; read-only downtime viewer (e.g., Philips HealthSuite Cloud).
            </div>
          </div>
          <div class="kv-box">
            <div class="kv-k amber">HL7 STORE-AND-FORWARD SAFETY NET</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">
              While PACS is offline, the HL7 Interface Engine safely queues Epic <code>ADT</code> and <code>ORM</code> messages on disk instead of dropping them—replaying them in order once PACS reconnects.
            </div>
          </div>
        </div>
      </div>
    </div>
  `,(m=document.getElementById("btn-trigger-outage"))==null||m.addEventListener("click",()=>{n.phase=1,n.completed=!1,n.buffers=[{ae:"CT_ER_01",priority:"STAT",total:4,buffered:4,ingested:0,replicated:!1},{ae:"CARD_CATH_01",priority:"STAT",total:2,buffered:2,ingested:0,replicated:!1},{ae:"MR_3T_02",priority:"ROUTINE",total:2,buffered:2,ingested:0,replicated:!1},{ae:"DX_INPT_04",priority:"ROUTINE",total:7,buffered:7,ingested:0,replicated:!1}],a("DOWNTIME","ERROR","02:00 AM ALERT: Primary PACS Storage Cluster (PACS_PROD) unreachable hospital-wide!"),d(),O(s,e,{logAudit:a,onStateChange:d})}),(t=document.getElementById("btn-reset-dt"))==null||t.addEventListener("click",()=>{n.phase=0,n.completed=!1,n.statFlushed=!1,n.buffers.forEach(u=>{u.buffered=0,u.ingested=u.total,u.replicated=!0}),a("DOWNTIME","INFO","Reset Downtime & DR simulator to normal standby."),d(),O(s,e,{logAudit:a,onStateChange:d})}),(p=document.getElementById("btn-dt-phase1"))==null||p.addEventListener("click",()=>{n.phase=2,a("DOWNTIME","WARN","Phase 1 Complete: Verified hospital-wide scope, declared Code Gray PACS Downtime, notified ER/Radiology/Cardiology/House Supervisor."),d(),O(s,e,{logAudit:a,onStateChange:d})}),(v=document.getElementById("btn-dt-phase2"))==null||v.addEventListener("click",()=>{n.phase=3,a("DOWNTIME","INFO","Phase 2 Active: Cloud VNA Read-Only Viewer enabled for priors; scanners buffering locally + ER STAT routing to backup teleradiology; Downtime Paper Requisitions active."),d(),O(s,e,{logAudit:a,onStateChange:d})}),(h=document.getElementById("btn-dt-flush-stat"))==null||h.addEventListener("click",()=>{n.statFlushed=!0,n.buffers.forEach(u=>{u.priority==="STAT"&&(u.buffered=0,u.ingested=u.total)}),a("DOWNTIME","INFO","Phase 3A: DR Standby online, C-ECHO verified on all scanners, flushed STAT ER CT & Cath Lab studies FIRST (6 exams ingested)."),d(),O(s,e,{logAudit:a,onStateChange:d})}),(A=document.getElementById("btn-dt-flush-routine"))==null||A.addEventListener("click",()=>{n.buffers.forEach(u=>{u.buffered=0,u.ingested=u.total}),n.phase=4,a("DOWNTIME","INFO","Phase 3B: Controlled backfill of Routine MRI & X-Ray queues complete (15/15 buffered studies received without saturating DICOM router)."),d(),O(s,e,{logAudit:a,onStateChange:d})}),(g=document.getElementById("btn-dt-phase4"))==null||g.addEventListener("click",()=>{n.buffers.forEach(u=>{u.replicated=!0}),n.completed=!0,e.missions.completeDowntime=!0,a("DOWNTIME","INFO","Phase 4 Complete: Verified 15/15 study-count parity across Modalities = PACS = Cloud VNA, cleared HL7 backlog, and closed Code Gray!"),d(),O(s,e,{logAudit:a,onStateChange:d})})}function de(s,e,a,d){return s.phase===0?`
      <div class="kv-box" style="background:#0d1a2e;border-color:rgba(56,189,248,0.38);">
        <div class="kv-k blue">READY FOR DRILL</div>
        <div class="kv-v" style="font-weight:400;line-height:1.55;">
          Click <strong>🚨 Simulate 2:00 AM PACS Cluster Outage</strong> above to walk step-by-step through how a hospital maintains emergency imaging continuity when primary PACS goes offline, then brings everything back with zero lost studies.
        </div>
      </div>`:s.phase===1?`
      <div class="kv-box" style="border-color:rgba(251,113,133,0.55);background:rgba(244,63,94,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k red">02:00 AM · PHASE 1 — DETECT, CONFIRM SCOPE &amp; DECLARE DOWNTIME</div>
        <p>All 4 imaging modalities report C-STORE failures to <code>PACS_PROD</code>. Ping to primary SAN cluster fails. You confirm this is a <strong>hospital-wide PACS outage</strong> (not a single scanner).</p>
        <p class="muted" style="font-size:13px;"><strong>Required Actions:</strong> Open P1 Bridge with IS Infrastructure &amp; Vendor Support, declare <strong>Code Gray (PACS Downtime)</strong>, and alert ER, Radiology, Cardiology, and House Supervisor within 5 minutes.</p>
        <div><button class="btn primary" id="btn-dt-phase1">✓ Declare Code Gray &amp; Notify Clinical Departments →</button></div>
      </div>`:s.phase===2?`
      <div class="kv-box" style="border-color:rgba(251,191,36,0.55);background:rgba(245,158,11,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k amber">02:10 AM · PHASE 2 — ACTIVE DOWNTIME CONTINUITY WORKFLOW</div>
        <p>Patient care NEVER stops when PACS is down! Right now, <strong>${e} new exams</strong> are holding safely on scanner local drives.</p>
        <p class="muted" style="font-size:13px;"><strong>Required Actions:</strong> 1) Direct physicians to the <strong>Read-Only Cloud VNA / DR Viewer</strong> for prior history. 2) Enable direct STAT send from ER CT to backup teleradiology. 3) Have technologists log every scan on <strong>Downtime Paper Requisitions</strong> (MRN + Accession #) for post-recovery reconciliation.</p>
        <div><button class="btn primary" id="btn-dt-phase2">✓ Activate VNA Read-Only DR &amp; Local Buffering Protocol →</button></div>
      </div>`:s.phase===3?`
      <div class="kv-box" style="border-color:rgba(56,189,248,0.55);background:rgba(14,165,233,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k blue">03:15 AM · PHASE 3 — FAILOVER RECOVERY &amp; PRIORITIZED BACKFILL</div>
        <p>Storage cluster has failed over to the DR standby and passed <code>C-ECHO</code>! <strong>Critical Rule:</strong> Never flush all modalities simultaneously or you will flood the DICOM router—always flush <strong>STAT ER / Cath Lab studies FIRST</strong>, then Routine queues.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn ${s.statFlushed?"success":"primary"}" id="btn-dt-flush-stat" ${s.statFlushed?"disabled":""}>
            ${s.statFlushed?"✓ 1. STAT ER & Cath Flushed (6/6)":"1. Flush STAT ER CT & Cath Lab First (6 exams)"}
          </button>
          <button class="btn primary" id="btn-dt-flush-routine" ${s.statFlushed?"":'disabled style="opacity:0.45;cursor:not-allowed;"'}>
            2. Backfill Routine MRI &amp; X-Ray Queues (9 exams) →
          </button>
        </div>
      </div>`:s.phase===4&&!s.completed?`
      <div class="kv-box" style="border-color:rgba(52,211,153,0.55);background:rgba(16,185,129,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k emerald">03:45 AM · PHASE 4 — POST-DOWNTIME STUDY PARITY &amp; RECONCILIATION</div>
        <p>All <strong>${a} / ${d}</strong> buffered studies have arrived in PACS! Before declaring All-Clear, you must audit <strong>100% Study-Count Parity</strong> (Modalities Sent == PACS Ingested == Cloud VNA Replicated), verify HL7 store-and-forward queues drained to 0, and reconcile any downtime paper requisitions.</p>
        <div><button class="btn success" id="btn-dt-phase4">✓ Verify 100% Study Parity &amp; Close Code Gray Downtime</button></div>
      </div>`:`
    <div class="kv-box" style="border-color:rgba(52,211,153,0.65);background:rgba(16,185,129,0.14);">
      <div class="kv-k emerald">✓ CODE GRAY CLOSED — 100% ZERO-LOSS RECOVERY VERIFIED</div>
      <div class="kv-v" style="font-weight:400;line-height:1.55;">
        All 15 downtime exams were backfilled in priority order (STAT first), matched to Epic Radiant/Cupid orders, and replicated to Cloud VNA. You can now walk an interviewer calmly through every single step of hospital PACS downtime &amp; disaster recovery!
      </div>
    </div>`}class le{constructor(e="/orthanc"){this.baseUrl=e.replace(/\/+$/,""),this.connected=!1,this.systemInfo=null}setBaseUrl(e){this.baseUrl=(e||"/orthanc").trim().replace(/\/+$/,"")}async request(e,a={}){const d=new AbortController,n=setTimeout(()=>d.abort(),5e3);try{const c=await fetch(`${this.baseUrl}${e}`,{...a,signal:d.signal});if(!c.ok){const i=await c.text().catch(()=>"");throw new Error(`HTTP ${c.status}${i?`: ${i.slice(0,120)}`:""}`)}return(c.headers.get("content-type")||"").includes("application/json")?await c.json():await c.text()}finally{clearTimeout(n)}}async connect(){const e=await this.request("/system");return this.connected=!0,this.systemInfo=e,e}async getStudiesExpanded(){const e=await this.request("/studies?expand");return Array.isArray(e)?e.map(a=>{var c,r,i;const d=a.MainDicomTags||{},n=a.PatientMainDicomTags||{};return{id:`ORTH-${a.ID}`,orthancId:a.ID,accession:d.AccessionNumber||"NO-ACC",mrn:n.PatientID||"NO-MRN",patient:(n.PatientName||"ANONYMOUS").replace(/\^/g,", "),dob:n.PatientBirthDate||"Unknown",sex:n.PatientSex||"U",modality:(((c=a.RequestedTags)==null?void 0:c.ModalitiesInStudy)||d.ModalitiesInStudy||"CT").split("\\")[0],department:"Live Orthanc DICOM",description:d.StudyDescription||"ORTHANC LIVE DICOM STUDY",seriesDesc:`${(a.Series||[]).length} DICOM Series (Live Server)`,images:(a.Series||[]).length,priority:"ROUTINE",status:"UNREAD",aeSource:((r=this.systemInfo)==null?void 0:r.DicomAet)||"ORTHANC",archive:`Live Orthanc v${((i=this.systemInfo)==null?void 0:i.Version)||""}`,priors:"Queried Live via REST API",studyTime:(d.StudyTime||"LIVE").slice(0,5),isLiveOrthanc:!0}}):[]}async getModalities(){return await this.request("/modalities?expand")}async dicomEcho(e){const a=performance.now();return await this.request(`/modalities/${encodeURIComponent(e)}/echo`,{method:"POST",body:"{}"}),Math.round(performance.now()-a)}async uploadDicomFile(e){const a=await e.arrayBuffer();return await this.request("/instances",{method:"POST",headers:{"Content-Type":"application/dicom"},body:a})}}const q="pacs_admin_sim_state_v2",S=new le("/orthanc");function ce(){try{const s=localStorage.getItem(q);if(s){const e=JSON.parse(s);return{...V(),...e}}}catch{}return V()}function H(){try{localStorage.setItem(q,JSON.stringify(o))}catch{}}let o=ce(),L=['<span class="term-ok">Windows PowerShell — Enterprise PACS Admin Workstation (RAD-ADM-04)</span>',"DCMTK v3.6.8 &amp; PACS SQL CLI loaded. Connected to PACS_PROD (10.42.8.100:104) &amp; CPACS_CORE (:11112).",`Type <span class="term-cmd">help</span> or click a quick command above to troubleshoot live systems.
`];const E=document.getElementById("main-pane"),pe=document.getElementById("audit-feed"),me=document.getElementById("mission-score"),Q=document.getElementById("missions-grid"),te=document.getElementById("missions-drawer"),x=document.getElementById("sim-modal"),ue=document.getElementById("sim-modal-content");let _="",b="ALL",X="MSG-901";function w(){return new Date().toTimeString().slice(0,8)}function y(s,e,a){o.auditLog.unshift({time:w(),user:s,level:e,msg:a}),o.auditLog.length>60&&o.auditLog.pop(),K()}function K(){const s=o.auditLog[0];if(!s)return;const e=s.level==="ERROR"?"red":s.level==="WARN"?"amber":"emerald";pe.innerHTML=`<span class="${e}">[${s.time} · ${s.user}]</span> ${s.msg}`}function R(){var c;const s=o.modalities.find(r=>r.id==="mod-ct1");s&&s.calledAE==="PACS_PROD"&&s.status==="ONLINE"&&(o.missions.fixCtEcho=!0);const e=o.hl7Channels.find(r=>r.id==="ch-orm");e&&e.status==="RUNNING"&&e.queued===0&&(o.missions.fixMwlChannel=!0),o.modalities.length>5&&o.modalities.slice(5).some(r=>r.status==="ONLINE")&&(o.missions.onboardModality=!0);const a=o.hangingProtocols.find(r=>r.id==="hp-chest");a&&a.seriesMatch.includes("*")&&a.layout==="2x2 MPR"&&Number(a.prefetchMonths)>=12&&a.dictationSync==="CONNECTED"&&(o.missions.fixHangingProtocol=!0),o.sqlAudited&&o.reportSigned&&(o.missions.runSqlAndSign=!0);const d=o.users.every(r=>!(r.hrStatus==="TERMINATED"&&r.pacsStatus==="ACTIVE")),n=o.hipaaAudit.every(r=>!r.suspicious||r.escalated);d&&n&&(o.missions.hipaaSecurity=!0),(c=o.downtime)!=null&&c.completed&&(o.missions.completeDowntime=!0),Y(),T(),H()}const z=[{key:"fixCtEcho",tab:"modalities",title:"1. Fix CT AE Title & C-ECHO",sub:"Fix CT_ER_01 Called AE (PACS_PRO -> PACS_PROD) & pass C-ECHO."},{key:"reconcileException",tab:"exceptions",title:"2. Reconcile Exception Queue",sub:"Match a quarantined study to its live RIS order (verify Name + DOB)."},{key:"fixMwlChannel",tab:"hl7",title:"3. Recover HL7 / MWL Queue",sub:"Restart blocked MWL_BROKER_01 channel to flush 14 ORM orders."},{key:"onboardModality",tab:"modalities",title:"4. Onboard New Modality",sub:"Add a new scanner (AE Title, IP, Port 104) & verify C-ECHO."},{key:"fixHangingProtocol",tab:"protocols",title:"5. Repair Hanging Protocol",sub:"Fix Dr. Chen’s CT Chest wildcard (*CHEST*), 2x2 MPR, prefetch & dictation."},{key:"runSqlAndSign",tab:"shell",title:"6. Run SQL Audit & Sign ORU",sub:"Run a SQL query in DCMTK/SQL Shell & sign a report in Viewer."},{key:"hipaaSecurity",tab:"security",title:"7. AD Offboarding & HIPAA Audit",sub:"Disable terminated tech t.brooks & lock VIP chart snooper (MRN-990011)."},{key:"completeDowntime",tab:"downtime",title:"8. Complete 2 AM Downtime DR",sub:"Run all 4 phases of the PACS outage, STAT backfill & parity audit."}];function Y(){const s=Object.values(o.missions).filter(Boolean).length;me.textContent=`${s} / ${z.length}`,Q.innerHTML=z.map(e=>{const a=o.missions[e.key];return`
      <button class="mission-card ${a?"done":""}" data-mtab="${e.tab}">
        <span class="mission-check">${a?"✓":"·"}</span>
        <span>
          <span class="mission-title">${e.title}</span>
          <span class="mission-sub">${e.sub}</span>
        </span>
      </button>`}).join(""),Q.querySelectorAll(".mission-card").forEach(e=>{e.addEventListener("click",()=>se(e.dataset.mtab))})}function T(){var h,A,g,u;document.getElementById("badge-studies").textContent=o.studies.length;const s=document.getElementById("badge-exceptions");s.textContent=o.exceptions.length,s.className=`nav-count ${o.exceptions.length>0?"alert":"ok"}`;const e=o.modalities.filter(C=>C.status!=="ONLINE").length,a=document.getElementById("badge-modalities");a.textContent=e>0?`${e} ERR`:`${o.modalities.length} OK`,a.className=`nav-count ${e>0?"alert":"ok"}`;const d=o.hl7Channels.filter(C=>C.status!=="RUNNING").length,n=document.getElementById("badge-hl7");n.textContent=d>0?`${d} BLK`:"OK",n.className=`nav-count ${d>0?"alert":"ok"}`;const c=o.hangingProtocols.filter(C=>C.dictationSync!=="CONNECTED"||C.prefetchMonths===0).length,r=document.getElementById("badge-protocols");r.textContent=c>0?`${c} ALRT`:"OK",r.className=`nav-count ${c>0?"alert":"ok"}`;const i=o.users.filter(C=>C.hrStatus==="TERMINATED"&&C.pacsStatus==="ACTIVE").length+o.hipaaAudit.filter(C=>C.suspicious&&!C.escalated).length,l=document.getElementById("badge-security");l&&(l.textContent=i>0?`${i} ALRT`:"OK",l.className=`nav-count ${i>0?"alert":"ok"}`);const m=document.getElementById("badge-downtime");m&&(m.textContent=(h=o.downtime)!=null&&h.completed?"✓ DR":((A=o.downtime)==null?void 0:A.phase)>0?`P${o.downtime.phase}`:"DR",m.className=`nav-count ${(g=o.downtime)!=null&&g.completed?"ok":((u=o.downtime)==null?void 0:u.phase)>0?"alert":"cli"}`);const t=o.examAnswers||{},p=Object.entries(t).filter(([C,I])=>{var D;return((D=P[Number(C)])==null?void 0:D.ans)===I}).length,v=document.getElementById("badge-readiness");v&&(v.textContent=`${p}/${P.length}`,v.className=`nav-count ${p>=12?"ok":"cli"}`)}function se(s){o.activeTab=s,document.querySelectorAll(".nav-item").forEach(e=>{e.classList.toggle("active",e.dataset.tab===s)}),$()}function M(){var d,n,c,r;const s=_.toLowerCase().trim(),e=o.studies.filter(i=>{const l=b==="ALL"||i.modality===b,m=`${i.accession} ${i.mrn} ${i.patient} ${i.description} ${i.department}`.toLowerCase();return l&&(!s||m.includes(s))}),a=o.studies.find(i=>i.id===o.selectedStudyId)||e[0];E.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>Enterprise Imaging Worklist (Radiology PACS &amp; Cardiology CPACS)</h1>
        <p>Search active studies, launch calibrated Diagnostic Viewer, prefetch VNA priors, or route studies to another AE Title.</p>
      </div>
      <div class="toolbar">
        <input type="search" id="inp-study-search" placeholder="Search Patient, MRN, Accession #..." value="${_}" style="width:240px;" />
        <select id="sel-study-mod">
          <option value="ALL" ${b==="ALL"?"selected":""}>All Modalities</option>
          <option value="CT" ${b==="CT"?"selected":""}>CT (Radiology)</option>
          <option value="MR" ${b==="MR"?"selected":""}>MR (Radiology)</option>
          <option value="DX" ${b==="DX"?"selected":""}>DX (X-Ray)</option>
          <option value="XA" ${b==="XA"?"selected":""}>XA (Cath CPACS)</option>
          <option value="US" ${b==="US"?"selected":""}>US (Echo CPACS)</option>
        </select>
      </div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Priority</th>
              <th>Accession #</th>
              <th>Patient Name / MRN</th>
              <th>Mod</th>
              <th>Study Description</th>
              <th>Imgs</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(i=>`
              <tr class="${a&&i.id===a.id?"selected":""}" data-sid="${i.id}" style="cursor:pointer;">
                <td><span class="pill ${i.priority.toLowerCase()}">${i.priority}</span></td>
                <td class="mono blue">${i.accession}</td>
                <td><strong>${i.patient}</strong><br /><span class="mono muted" style="font-size:13px;">${i.mrn} · DOB ${i.dob}</span></td>
                <td><span class="pill ${i.modality.toLowerCase()}">${i.modality}</span></td>
                <td>${i.description}<br /><span class="muted" style="font-size:13px;">${i.department} · Source: ${i.aeSource}</span></td>
                <td class="mono">${i.images}</td>
                <td><span class="pill ${i.status.toLowerCase()}">${i.status.replace("_"," ")}</span></td>
                <td>
                  <button class="small-btn primary btn-open-viewer" data-sid="${i.id}">⊞ View / Sign</button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    ${a?`
      <div class="card">
        <div class="card-head">
          <span>Study Admin Inspector — ${a.accession} (${a.patient})</span>
          <div class="toolbar">
            <button class="small-btn" id="btn-split-study">✂ Split Study</button>
            <button class="small-btn" id="btn-prefetch-prior">↓ Prefetch VNA Prior</button>
            <button class="small-btn" id="btn-route-study">⇄ Push C-STORE to 3D Lab</button>
            <button class="small-btn primary" id="btn-launch-selected">⊞ Open Diagnostic Viewer</button>
          </div>
        </div>
        <div class="card-pad detail-grid">
          <div class="kv-box"><div class="kv-k">(0008,0050) ACCESSION</div><div class="kv-v mono blue">${a.accession}</div></div>
          <div class="kv-box"><div class="kv-k">(0010,0020) PATIENT MRN</div><div class="kv-v mono">${a.mrn}</div></div>
          <div class="kv-box"><div class="kv-k">(0008,103E) SERIES DESC</div><div class="kv-v mono">${a.seriesDesc}</div></div>
          <div class="kv-box"><div class="kv-k">SOURCE MODALITY AE</div><div class="kv-v mono">${a.aeSource}</div></div>
          <div class="kv-box"><div class="kv-k">STORAGE / ARCHIVE TIER</div><div class="kv-v">${a.archive}</div></div>
          <div class="kv-box"><div class="kv-k">VNA PRIOR COMPARISON</div><div class="kv-v emerald">${a.priors}</div></div>
        </div>
      </div>`:""}
  `,document.getElementById("inp-study-search").addEventListener("input",i=>{_=i.target.value,M()}),document.getElementById("sel-study-mod").addEventListener("change",i=>{b=i.target.value,M()}),E.querySelectorAll("tr[data-sid]").forEach(i=>{i.addEventListener("click",l=>{l.target.closest("button")||(o.selectedStudyId=i.dataset.sid,M())})}),E.querySelectorAll(".btn-open-viewer").forEach(i=>{i.addEventListener("click",()=>Z(i.dataset.sid))}),(d=document.getElementById("btn-launch-selected"))==null||d.addEventListener("click",()=>Z(a.id)),(n=document.getElementById("btn-split-study"))==null||n.addEventListener("click",()=>he(a)),(c=document.getElementById("btn-prefetch-prior"))==null||c.addEventListener("click",()=>{a.priors="2025-11-14 PRIOR FETCHED FROM CLOUD VNA (C-MOVE OK)",y("ADMIN","INFO",`Manual VNA Prior Prefetch completed for ${a.accession} (${a.mrn}).`),H(),M()}),(r=document.getElementById("btn-route-study"))==null||r.addEventListener("click",()=>{y("DICOM","INFO",`C-STORE Push ${a.accession} (${a.images} imgs) -> TERARECON_3D:104 [0x0000 SUCCESS].`)})}function he(s){const e=`ACC-${Math.floor(88700+Math.random()*250)}`;k(`
    <div class="modal-head">
      <h2>✂ Split DICOM Study — ${s.accession} (${s.patient})</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">A core daily PACS Admin I workflow: when a scanner sends combined body parts under 1 Accession #, split the secondary series onto its own RIS Accession # with a newly generated StudyInstanceUID.</p>
      <div class="form-grid">
        <label class="form-field">
          <span>Original Study Accession # (Keeps Series 1)</span>
          <input type="text" class="mono" value="${s.accession}" disabled />
        </label>
        <label class="form-field">
          <span>Target New Accession # (Secondary Order)</span>
          <input type="text" id="split-new-acc" class="mono" value="${e}" />
        </label>
        <label class="form-field full">
          <span>New Split Exam Description</span>
          <input type="text" id="split-new-desc" value="${s.modality} SECONDARY SERIES (SPLIT FROM ${s.accession})" />
        </label>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Cancel</button>
      <button class="btn primary" id="m-commit-split">✂ Commit Study Split &amp; Re-Index</button>
    </div>
  `),document.getElementById("m-close").onclick=f,document.getElementById("m-cancel").onclick=f,document.getElementById("m-commit-split").onclick=()=>{const a=document.getElementById("split-new-acc").value.trim()||e,d=document.getElementById("split-new-desc").value.trim(),n=Math.max(1,Math.floor(s.images/2));s.images=Math.max(1,s.images-n),o.studies.unshift({...s,id:`ST-SPLIT-${Date.now()}`,accession:a,description:d,images:n,status:"UNREAD",studyTime:w().slice(0,5)}),y("ADMIN","INFO",`Split study ${s.accession} -> created linked study ${a} (${n} images, new StudyInstanceUID).`),f(),H(),T(),M()}}function ae(){E.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>PACS Exception / Unmatched Queue Reconciliation</h1>
        <p>When technologists bypass Modality Worklist and mistype MRN or Accession #, studies quarantine here. Verify 2 patient identifiers against RIS Orders before merging.</p>
      </div>
    </div>

    <div class="split-grid">
      <div class="card">
        <div class="card-head">
          <span>Quarantined Studies (${o.exceptions.length})</span>
          <span class="pill ${o.exceptions.length?"error":"online"}">${o.exceptions.length?"ACTION REQUIRED":"QUEUE CLEAR"}</span>
        </div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:12px;">
          ${o.exceptions.length===0?'<p class="emerald"><strong>✓ All unmatched studies have been reconciled and indexed into the main Worklist!</strong></p>':o.exceptions.map(s=>`
              <div class="kv-box" style="border-color:rgba(251,113,133,0.45);display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong class="red">${s.id} · ${s.reason}</strong>
                  <span class="pill ${s.modality.toLowerCase()}">${s.modality} · ${s.images} imgs</span>
                </div>
                <div style="font-size:12.5px;">
                  <strong>Patient:</strong> ${s.sentPatient} &nbsp;|&nbsp; <strong>DOB:</strong> ${s.dob}<br />
                  <strong>Sent Acc#:</strong> <span class="mono red">${s.sentAccession}</span> &nbsp;|&nbsp;
                  <strong>Sent MRN:</strong> <span class="mono amber">${s.sentMrn}</span><br />
                  <strong>Exam:</strong> ${s.description} <span class="muted">(from ${s.aeSource})</span>
                </div>
                <div>
                  <button class="small-btn primary btn-reconcile" data-exid="${s.id}">⇄ Reconcile &amp; Match to RIS Order</button>
                </div>
              </div>`).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <span>Live EHR / RIS Orders (Epic Radiant &amp; Cupid Source of Truth)</span>
          <span class="pill online">LIVE HL7 SYNC</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Valid Acc#</th>
                <th>Valid MRN</th>
                <th>Patient / DOB</th>
                <th>Exam / Source</th>
              </tr>
            </thead>
            <tbody>
              ${o.risOrders.map(s=>`
                <tr>
                  <td class="mono emerald"><strong>${s.accession}</strong></td>
                  <td class="mono">${s.mrn}</td>
                  <td><strong>${s.patient}</strong><br /><span class="muted" style="font-size:13px;">DOB ${s.dob}</span></td>
                  <td>${s.exam}<br /><span class="muted" style="font-size:13px;">${s.source} · ${s.risStatus}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,E.querySelectorAll(".btn-reconcile").forEach(s=>{s.addEventListener("click",()=>ve(s.dataset.exid))})}function ve(s){const e=o.exceptions.find(a=>a.id===s);e&&(k(`
    <div class="modal-head">
      <h2>Reconcile Exception Study — ${e.id} (${e.sentPatient})</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">Compare <strong>Patient Name + DOB</strong> with the live RIS Order below, then select the exact matching RIS order to correct DICOM tags <code>(0008,0050)</code> and <code>(0010,0020)</code>.</p>
      <div class="detail-grid">
        <div class="kv-box"><div class="kv-k">SENT PATIENT / DOB</div><div class="kv-v">${e.sentPatient} (${e.dob})</div></div>
        <div class="kv-box"><div class="kv-k">SENT ACCESSION (BAD)</div><div class="kv-v mono red">${e.sentAccession}</div></div>
        <div class="kv-box"><div class="kv-k">SENT MRN</div><div class="kv-v mono amber">${e.sentMrn}</div></div>
      </div>

      <label class="form-field">
        <span>Select Verified Matching RIS Order (2-Identifier Patient Safety Check):</span>
        <select id="sel-ris-match">
          <option value="">-- Choose verified RIS Order --</option>
          ${o.risOrders.map(a=>`<option value="${a.orderId}">${a.accession} | ${a.mrn} | ${a.patient} (DOB ${a.dob}) — ${a.exam}</option>`).join("")}
        </select>
      </label>
      <div id="rec-error" class="red" style="font-size:12.5px;"></div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Cancel</button>
      <button class="btn success" id="m-commit-rec">✓ Commit Merge &amp; Index to PACS</button>
    </div>
  `),document.getElementById("m-close").onclick=f,document.getElementById("m-cancel").onclick=f,document.getElementById("m-commit-rec").onclick=()=>{const a=document.getElementById("sel-ris-match").value,d=document.getElementById("rec-error");if(!a){d.textContent="Select a matching RIS order first.";return}const n=o.risOrders.find(c=>c.orderId===a);if(n.patient!==e.sentPatient||n.dob!==e.dob){d.textContent=`PATIENT SAFETY BLOCK: "${n.patient} (${n.dob})" does NOT match "${e.sentPatient} (${e.dob})". Never merge onto the wrong patient!`,y("SAFETY","ERROR",`Blocked wrong-patient merge attempt on ${e.id}!`);return}o.exceptions=o.exceptions.filter(c=>c.id!==e.id),n.risStatus="LINKED — IMAGES AVAILABLE",o.studies.unshift({id:`ST-REC-${Date.now()}`,accession:n.accession,mrn:n.mrn,patient:n.patient,dob:n.dob,sex:"U",modality:e.modality,department:"Radiology",description:n.exam,seriesDesc:"RECONCILED DICOM SERIES",images:e.images,priority:"STAT",status:"UNREAD",aeSource:e.aeSource,archive:"Tier-1 NVMe + VNA",priors:"Reconciled — Prefetch Queued",studyTime:w().slice(0,5)}),o.missions.reconcileException=!0,y("ADMIN","INFO",`Reconciled ${e.id} -> Linked to ${n.accession} (${n.mrn}) & published to EHR.`),f(),R(),ae()})}function j(){E.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>Imaging Modalities &amp; DICOM AE Title Registry</h1>
        <p>Configure scanner Calling/Called AE Titles, IP addresses, and TCP Ports (104 for PACS_PROD, 11112 for CPACS_CORE) and verify connectivity via DICOM C-ECHO.</p>
      </div>
      <div class="toolbar">
        <button class="btn primary" id="btn-add-mod">+ Add New Modality</button>
      </div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Modality Name</th>
              <th>Calling AE (Scanner)</th>
              <th>Called AE (Target)</th>
              <th>IP : Port</th>
              <th>Last C-ECHO Result</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${o.modalities.map(s=>`
              <tr>
                <td><span class="pill ${s.status.toLowerCase()}">${s.status}</span></td>
                <td><strong>${s.name}</strong><br /><span class="muted" style="font-size:13px;">Modality Tag: ${s.modality} · MWL: ${s.mwl?"ON":"OFF"}</span></td>
                <td class="mono blue">${s.callingAE}</td>
                <td class="mono ${s.calledAE!==s.expectedCalledAE?"red":"emerald"}">${s.calledAE}</td>
                <td class="mono">${s.ip} : ${s.port}</td>
                <td class="mono" style="font-size:13.5px;">${s.lastEcho}</td>
                <td style="white-space:nowrap;">
                  <button class="small-btn primary btn-echo" data-mid="${s.id}">⚡ C-ECHO</button>
                  <button class="small-btn btn-edit-mod" data-mid="${s.id}">✎ Edit</button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,E.querySelectorAll(".btn-echo").forEach(s=>{s.addEventListener("click",()=>{const e=o.modalities.find(a=>a.id===s.dataset.mid);if(e){if(e.calledAE!==e.expectedCalledAE)e.status="ERROR",e.lastEcho=`REJECTED (Unknown Called AE "${e.calledAE}")`,y("DICOM","ERROR",`C-ECHO FAILED: ${e.callingAE} -> ${e.calledAE} (Expected "${e.expectedCalledAE}")`);else if(e.port!==104&&e.port!==11112)e.status="ERROR",e.lastEcho=`TIMEOUT (Port ${e.port} refused — use 104 or 11112)`,y("DICOM","ERROR",`C-ECHO TIMEOUT on ${e.callingAE}:${e.port}`);else{e.status="ONLINE";const a=7+Math.floor(Math.random()*8);e.lastEcho=`0x0000 OK (${a}ms)`,y("DICOM","INFO",`C-ECHO SUCCESS: ${e.callingAE} -> ${e.calledAE} (${e.ip}:${e.port}) [${a}ms]`)}R(),j()}})}),E.querySelectorAll(".btn-edit-mod").forEach(s=>{s.addEventListener("click",()=>J(s.dataset.mid))}),document.getElementById("btn-add-mod").addEventListener("click",()=>J(null))}function J(s){const e=s?o.modalities.find(d=>d.id===s):null,a=!e;k(`
    <div class="modal-head">
      <h2>${a?"Onboard New Imaging Modality":`Edit DICOM Configuration — ${e.callingAE}`}</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">Remember the 3 DICOM pillars: <strong>Calling/Called AE Title</strong> (exact &amp; case-sensitive), <strong>IP Address</strong>, and <strong>TCP Port</strong> (<code>104</code> for Radiology <code>PACS_PROD</code>, <code>11112</code> for Cardiology <code>CPACS_CORE</code>).</p>
      <div class="form-grid">
        <label class="form-field full">
          <span>Modality Display Name</span>
          <input type="text" id="f-name" value="${e?e.name:"ER Ultrasound Unit 05"}" />
        </label>
        <label class="form-field">
          <span>Modality Type (0008,0060)</span>
          <select id="f-mod">
            ${["CT","MR","DX","US","XA"].map(d=>`<option value="${d}" ${((e==null?void 0:e.modality)||"US")===d?"selected":""}>${d}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">
          <span>Calling AE Title (Scanner)</span>
          <input type="text" id="f-calling" class="mono" value="${e?e.callingAE:"US_ER_05"}" />
        </label>
        <label class="form-field">
          <span>Called AE Title (Destination PACS)</span>
          <input type="text" id="f-called" class="mono" value="${e?e.calledAE:"PACS_PROD"}" />
        </label>
        <label class="form-field">
          <span>Scanner IP Address</span>
          <input type="text" id="f-ip" class="mono" value="${e?e.ip:"10.42.12.55"}" />
        </label>
        <label class="form-field">
          <span>TCP Port (104 or 11112)</span>
          <input type="number" id="f-port" class="mono" value="${e?e.port:104}" />
        </label>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Cancel</button>
      <button class="btn primary" id="m-save-mod">Save &amp; Run C-ECHO</button>
    </div>
  `),document.getElementById("m-close").onclick=f,document.getElementById("m-cancel").onclick=f,document.getElementById("m-save-mod").onclick=()=>{const d=document.getElementById("f-name").value.trim(),n=document.getElementById("f-mod").value,c=document.getElementById("f-calling").value.trim(),r=document.getElementById("f-called").value.trim(),i=document.getElementById("f-ip").value.trim(),l=Number(document.getElementById("f-port").value),m=e?e.expectedCalledAE:l===11112?"CPACS_CORE":"PACS_PROD",t=r===m&&(l===104||l===11112);a?(o.modalities.push({id:`mod-${Date.now()}`,name:d,modality:n,callingAE:c,calledAE:r,expectedCalledAE:m,ip:i,port:l,mwl:!0,status:t?"ONLINE":"ERROR",lastEcho:t?"0x0000 OK (10ms · Onboarded)":"REJECTED (Check AE/Port)"}),y("ADMIN",t?"INFO":"ERROR",`Onboarded modality ${c} -> ${r}:${l} (${t?"C-ECHO OK":"FAILED"})`)):(e.name=d,e.modality=n,e.callingAE=c,e.calledAE=r,e.ip=i,e.port=l,e.status=t?"ONLINE":"ERROR",e.lastEcho=t?"0x0000 OK (9ms · Config Synced)":`REJECTED (Unknown Called AE "${r}")`,y("ADMIN",t?"INFO":"ERROR",`Updated ${c} -> ${r}:${l} (${t?"C-ECHO SUCCESS":"FAILED"})`)),f(),R(),j()}}function F(){const s=o.hl7Messages.find(a=>a.id===X)||o.hl7Messages[0],e=a=>a.split(`
`).map(d=>`<span class="hl7-seg-name">${d.slice(0,3)}</span>${d.slice(3)}`).join(`
`);E.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>HL7 v2 Interface Engine &amp; Modality Worklist (MWL) Monitor</h1>
        <p>Monitor inbound/outbound Epic Radiant &amp; Cupid channels, restart stalled MLLP threads, and inspect raw HL7 segments (MSH, PID, ORC, OBR, OBX).</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><span>Active HL7 MLLP Channels</span></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Channel Name</th>
              <th>Flow / Endpoint</th>
              <th>Message Types</th>
              <th>Queued</th>
              <th>Last ACK</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${o.hl7Channels.map(a=>`
              <tr>
                <td><span class="pill ${a.status.toLowerCase()}">${a.status}</span></td>
                <td><strong>${a.name}</strong></td>
                <td class="mono muted">${a.direction}<br />${a.port}</td>
                <td class="mono">${a.types}</td>
                <td class="mono ${a.queued>0?"red":"emerald"}"><strong>${a.queued}</strong></td>
                <td class="mono" style="font-size:13.5px;">${a.lastAck}</td>
                <td>
                  <button class="small-btn ${a.status==="BLOCKED"?"success":""} btn-restart-hl7" data-cid="${a.id}">
                    ${a.status==="BLOCKED"?"↻ Restart & Flush Queue":"↻ Bounce Thread"}
                  </button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="split-grid">
      <div class="card">
        <div class="card-head"><span>Recent HL7 Messages (Click to Inspect)</span></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Time</th><th>Type</th><th>Channel</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${o.hl7Messages.map(a=>`
                <tr class="${s&&a.id===s.id?"selected":""}" data-msgid="${a.id}" style="cursor:pointer;">
                  <td class="mono muted">${a.time}</td>
                  <td><span class="pill ct">${a.type}</span></td>
                  <td class="mono">${a.channel}</td>
                  <td><span class="pill ${a.status.includes("QUEUED")?"queued":"online"}">${a.status}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><span>Raw HL7 v2 Segment Inspector — ${s.id} (${s.type})</span></div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="hl7-raw">${e(s.raw)}</div>
          <div style="font-size:13.5px;color:var(--text-dim);line-height:1.5;">
            <strong class="emerald">MSH</strong> = Header (sender/receiver/type) ·
            <strong class="emerald">PID</strong> = Patient MRN, Name, DOB ·
            <strong class="emerald">ORC</strong> = Order Control (NW=New, STAT) ·
            <strong class="emerald">OBR</strong> = Accession # &amp; Exam Code ·
            <strong class="emerald">OBX</strong> = Final Report Text
          </div>
        </div>
      </div>
    </div>
  `,E.querySelectorAll(".btn-restart-hl7").forEach(a=>{a.addEventListener("click",()=>{const d=o.hl7Channels.find(c=>c.id===a.dataset.cid);if(!d)return;const n=d.queued;d.status="RUNNING",d.queued=0,d.lastAck="AA (5ms · Socket Restored)",o.hl7Messages.forEach(c=>{c.channel==="MWL_BROKER_01"&&c.status==="QUEUED"&&(c.status="DELIVERED (AA)")}),y("HL7","INFO",`Restarted ${d.name} — flushed ${n} queued ORM^O01 orders to Modality Worklist!`),R(),F()})}),E.querySelectorAll("tr[data-msgid]").forEach(a=>{a.addEventListener("click",()=>{X=a.dataset.msgid,F()})})}function G(){E.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>Reading Room — Hanging Protocols, Exam Filters &amp; Dictation Sync</h1>
        <p>Support radiologists &amp; cardiologists by tuning DICOM Series Description matching rules, VNA prior-prefetch windows, and voice dictation Accession locking.</p>
      </div>
    </div>

    <div class="hp-grid">
      ${o.hangingProtocols.map(s=>{const e=s.dictationSync!=="CONNECTED"||s.prefetchMonths===0||!s.seriesMatch.includes("*");return`
          <div class="card" style="${e?"border-color:rgba(251,113,133,0.55);":""}">
            <div class="card-head">
              <span>${s.physician}</span>
              <span class="pill ${e?"error":"online"}">${e?"TICKET OPEN":"HEALTHY"}</span>
            </div>
            <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
              <div class="muted" style="font-size:13.5px;">Workstation: <span class="mono blue">${s.workstation}</span> · Filter: <strong>${s.examFilter}</strong></div>

              <div class="form-grid">
                <label class="form-field full">
                  <span>Series Description Wildcard Match (0008,103E)</span>
                  <input type="text" class="mono hp-series" data-hpid="${s.id}" value="${s.seriesMatch}" />
                </label>
                <label class="form-field">
                  <span>Monitor Layout Preset</span>
                  <select class="hp-layout" data-hpid="${s.id}">
                    ${["1x1","2x1 Side-by-Side","2x2 MPR","Cardiology 2x2 Cine"].map(a=>`<option value="${a}" ${s.layout===a?"selected":""}>${a}</option>`).join("")}
                  </select>
                </label>
                <label class="form-field">
                  <span>VNA Prior Prefetch (Months)</span>
                  <input type="number" class="mono hp-prefetch" data-hpid="${s.id}" value="${s.prefetchMonths}" min="0" max="60" />
                </label>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;flex-wrap:wrap;gap:8px;">
                <div>
                  <span class="muted" style="font-size:13.5px;">Dictation Context Sync: </span>
                  <span class="pill ${s.dictationSync.toLowerCase()}">${s.dictationSync}</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${s.dictationSync!=="CONNECTED"?`<button class="small-btn success btn-fix-dict" data-hpid="${s.id}">Reconnect Dictation</button>`:""}
                  <button class="small-btn btn-ws-cache" data-ws="${s.workstation}">🧹 Clear Cache</button>
                  <button class="small-btn btn-ws-gsdf" data-ws="${s.workstation}">🖥️ GSDF Check</button>
                  <button class="small-btn primary btn-save-hp" data-hpid="${s.id}">Save Profile</button>
                </div>
              </div>
            </div>
          </div>`}).join("")}
    </div>
  `,E.querySelectorAll(".btn-fix-dict").forEach(s=>{s.addEventListener("click",()=>{const e=o.hangingProtocols.find(a=>a.id===s.dataset.hpid);e&&(e.dictationSync="CONNECTED",y("ADMIN","INFO",`Rebound PowerScribe Dictation Context Sync on ${e.workstation} (Accession Lock active).`),R(),G())})}),E.querySelectorAll(".btn-ws-cache").forEach(s=>{s.addEventListener("click",()=>{y("WIN11","INFO",`Cleared local PACS viewer cache on ${s.dataset.ws} (freed 4.2 GB — fast image load restored).`)})}),E.querySelectorAll(".btn-ws-gsdf").forEach(s=>{s.addEventListener("click",()=>{y("QA","INFO",`DICOM GSDF Luminance Calibration PASSED on ${s.dataset.ws} (Peak 500 cd/m², Delta < 2.1%).`)})}),E.querySelectorAll(".btn-save-hp").forEach(s=>{s.addEventListener("click",()=>{const e=s.dataset.hpid,a=o.hangingProtocols.find(d=>d.id===e);a&&(a.seriesMatch=E.querySelector(`.hp-series[data-hpid="${e}"]`).value.trim(),a.layout=E.querySelector(`.hp-layout[data-hpid="${e}"]`).value,a.prefetchMonths=Number(E.querySelector(`.hp-prefetch[data-hpid="${e}"]`).value),y("ADMIN","INFO",`Saved Hanging Protocol for ${a.physician}: Match="${a.seriesMatch}", Layout=${a.layout}, Prefetch=${a.prefetchMonths}mo.`),R(),G())})})}function ge(){const s=["help","netstat -an","echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104","dcmdump ACC-88412","hl7parse MSG-901","findscu -mwl CT","sql SELECT * FROM studies WHERE priority='STAT'","ipconfig"];E.innerHTML=`
    <div class="pane-header">
      <div>
        <h1>Windows PACS Admin Shell — DCMTK &amp; SQL Diagnostics</h1>
        <p>Practice real command-line troubleshooting used by Windows PACS Administrators: <code>echoscu</code>, <code>findscu</code>, <code>storescu</code>, <code>ping</code>, and live <code>sql</code> queries.</p>
      </div>
    </div>

    <div class="terminal-card">
      <div class="terminal-topbar">
        <span>Administrator: Windows PowerShell — RAD-ADM-04 (C:\\PACS\\Tools\\dcmtk)</span>
        <span class="emerald">● LIVE CONNECTED TO SIMULATOR STATE</span>
      </div>
      <div class="terminal-quick">
        ${s.map(n=>`<button class="cmd-chip" data-cmd="${n.replace(/"/g,"&quot;")}">${n}</button>`).join("")}
      </div>
      <div class="terminal-output" id="term-output">${L.join(`
`)}</div>
      <form class="terminal-input-row" id="term-form">
        <span class="terminal-prompt">PS C:\\PACS\\Admin&gt;</span>
        <input type="text" class="terminal-input" id="term-input" autocomplete="off" placeholder="Type a command (e.g., echoscu, findscu -mwl, sql SELECT * FROM studies)..." />
      </form>
    </div>
  `;const e=document.getElementById("term-output"),a=document.getElementById("term-input");e.scrollTop=e.scrollHeight;function d(n){if(!n.trim())return;const c=ne(n,o,{logAudit:y,checkMissions:R});c.clear?L=[]:L.push(`<span class="term-cmd">PS C:\\PACS\\Admin&gt; ${n}</span>
${c.html}
`),e.innerHTML=L.join(`
`),e.scrollTop=e.scrollHeight,T()}document.getElementById("term-form").addEventListener("submit",n=>{n.preventDefault();const c=a.value;a.value="",d(c)}),E.querySelectorAll(".cmd-chip").forEach(n=>{n.addEventListener("click",()=>{d(n.dataset.cmd),a.focus()})}),a.focus()}function Z(s){const e=o.studies.find(l=>l.id===s);if(!e)return;let a=400,d=40;k(`
    <div class="modal-head">
      <h2>Diagnostic Viewer — ${e.patient} (${e.accession} · ${e.modality})</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <div class="viewer-grid">
        <div class="vp-box">
          <div class="vp-tag tl">AXIAL · ${e.seriesDesc}</div>
          <div class="vp-tag tr">${e.accession}</div>
          <canvas id="dv-c0" width="320" height="220"></canvas>
          <div class="vp-tag bl" id="dv-ww0">WW: 400 · WL: 40</div>
        </div>
        <div class="vp-box">
          <div class="vp-tag tl">PRIOR COMPARISON (VNA)</div>
          <div class="vp-tag tr">${e.priors}</div>
          <canvas id="dv-c1" width="320" height="220"></canvas>
          <div class="vp-tag bl">LINKED SCROLL · GSDF CALIBRATED</div>
        </div>
      </div>

      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
        <label style="flex:1;font-size:13.5px;">Window Width (Contrast): <strong id="lbl-ww">400</strong>
          <input type="range" id="dv-sl-ww" min="60" max="1400" value="400" style="width:100%;" />
        </label>
        <label style="flex:1;font-size:13.5px;">Window Level (Brightness): <strong id="lbl-wl">40</strong>
          <input type="range" id="dv-sl-wl" min="-350" max="450" value="40" style="width:100%;" />
        </label>
      </div>

      <label class="form-field">
        <span>Voice Dictation Report (Synced to ${e.accession} — Transmits HL7 ORU^R01 on Sign):</span>
        <textarea class="report-box" id="dv-report">EXAM: ${e.description}
PATIENT: ${e.patient} (${e.mrn}) · ACCESSION: ${e.accession}
FINDINGS: Diagnostic quality exam reviewed with prior comparison (${e.priors}). No acute interval abnormality identified.
IMPRESSION: Stable findings; no acute process.</textarea>
      </label>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Close Viewer</button>
      <button class="btn success" id="m-sign-oru">✓ Sign &amp; Send HL7 ORU^R01 to EHR</button>
    </div>
  `);const n=document.getElementById("dv-c0"),c=document.getElementById("dv-c1");function r(l,m){const t=l.getContext("2d"),p=l.width,v=l.height,h=p/2,A=v/2,g=u=>{const C=420/Math.max(a,60),I=(40-d)*.16,D=Math.round(Math.max(0,Math.min(255,(u-128)*C+128+I)));return`rgb(${D},${D},${D})`};t.fillStyle="#02050b",t.fillRect(0,0,p,v),e.modality==="XA"||e.modality==="US"?(t.fillStyle=g(150),t.beginPath(),t.arc(h,A,90,0,Math.PI*2),t.fill(),t.strokeStyle=g(25),t.lineWidth=4,t.beginPath(),t.moveTo(h-10,26),t.quadraticCurveTo(h+18,A,h+45,A+68),t.moveTo(h+6,A-12),t.quadraticCurveTo(h-38,A+12,h-48,A+64),t.stroke()):(t.fillStyle=g(128),t.beginPath(),t.ellipse(h,A,m?80:86,m?64:68,0,0,Math.PI*2),t.fill(),t.fillStyle=g(24),t.beginPath(),t.ellipse(h-28,A-4,22,34,-.15,0,Math.PI*2),t.ellipse(h+28,A-4,22,34,.15,0,Math.PI*2),t.fill(),t.fillStyle=g(240),t.beginPath(),t.arc(h,A+32,10,0,Math.PI*2),t.fill())}function i(){r(n,!1),r(c,!0),document.getElementById("dv-ww0").textContent=`WW: ${a} · WL: ${d}`}i(),document.getElementById("dv-sl-ww").addEventListener("input",l=>{a=Number(l.target.value),document.getElementById("lbl-ww").textContent=a,i()}),document.getElementById("dv-sl-wl").addEventListener("input",l=>{d=Number(l.target.value),document.getElementById("lbl-wl").textContent=d,i()}),document.getElementById("m-close").onclick=f,document.getElementById("m-cancel").onclick=f,document.getElementById("m-sign-oru").onclick=()=>{const l=document.getElementById("dv-report").value.trim();e.status="FINAL",o.reportSigned=!0,o.hl7Messages.unshift({id:`MSG-${Math.floor(902+Math.random()*90)}`,time:w(),channel:"DICTATION_ORU_OUT",type:"ORU^R01",status:"DELIVERED (AA)",raw:`MSH|^~\\&|POWERSCRIBE|EMC|EPIC_RADIANT|EMC|20261203${w().replace(/:/g,"")}||ORU^R01|SIGNED|P|2.5
PID|1||${e.mrn}^^^EMC||${e.patient.replace(", ","^")}||${e.dob.replace(/-/g,"")}|${e.sex}
OBR|1|ORD-${e.accession}|${e.accession}|${e.modality}_EXAM|||||||||||||||F
OBX|1|TX|IMPRESSION||${l.split(`
`).pop()}`}),y("HL7","INFO",`Signed & transmitted HL7 ORU^R01 for ${e.accession} -> EHR/RIS (Status: FINAL).`),f(),R(),$()}}function k(s){ue.innerHTML=s,x.classList.remove("hidden")}function f(){x.classList.add("hidden")}x.addEventListener("click",s=>{s.target===x&&f()});window.addEventListener("keydown",s=>{s.key==="Escape"&&f()});function $(){o.activeTab==="studies"?M():o.activeTab==="exceptions"?ae():o.activeTab==="modalities"?j():o.activeTab==="hl7"?F():o.activeTab==="protocols"?G():o.activeTab==="shell"?ge():o.activeTab==="docs"?E.innerHTML=oe():o.activeTab==="security"?N(E,o,{logAudit:y,openModal:k,closeModal:f,onStateChange:()=>R()}):o.activeTab==="downtime"?O(E,o,{logAudit:y,onStateChange:()=>R()}):o.activeTab==="readiness"&&W(E,o,{logAudit:y,onStateChange:()=>{H(),T()}})}function Ce(){var a,d,n,c;const s=document.getElementById("orthanc-status-label");k(`
    <div class="modal-head">
      <h2>🔌 Live Orthanc DICOM Server Bridge (Real REST API &amp; C-ECHO)</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">
        Connect this console to a <strong>real Orthanc DICOM Server</strong> via HTTP REST (<code>GET /system</code>, <code>GET /studies?expand</code>, <code>POST /instances</code>, <code>POST /modalities/{id}/echo</code>). Run <code>docker compose up -d</code> in the repo root to spin up a real local Orthanc server on port <code>8042</code> (DICOM port <code>4242</code>).
      </p>

      <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;">
        <label class="form-field" style="flex:1;min-width:240px;">
          <span>Orthanc REST Endpoint URL (local Vite proxy: <code>/orthanc</code> or CORS URL)</span>
          <input type="text" id="orth-url" class="mono" value="${S.baseUrl}" />
        </label>
        <button class="btn primary" id="btn-orth-test">⚡ Connect &amp; Sync Studies</button>
      </div>

      <div class="kv-box" id="orth-result-box">
        <div class="kv-k ${S.connected?"emerald":"blue"}">${S.connected?"🟢 LIVE ORTHANC CONNECTED":"SIMULATION MODE (NO LIVE SERVER CONNECTED YET)"}</div>
        <div class="kv-v" style="font-weight:400;" id="orth-result-text">
          ${S.connected?`Connected to ${(a=S.systemInfo)==null?void 0:a.Name} (Orthanc v${(d=S.systemInfo)==null?void 0:d.Version} · AE Title: ${(n=S.systemInfo)==null?void 0:n.DicomAet} · Port ${(c=S.systemInfo)==null?void 0:c.DicomPort})`:'Click "Connect & Sync Studies" after running docker compose up -d locally—or keep exploring with realistic simulated hospital data.'}
        </div>
      </div>

      <div class="form-grid">
        <div class="kv-box" style="display:flex;flex-direction:column;gap:8px;">
          <div class="kv-k blue">UPLOAD REAL .DCM TO ORTHANC (POST /instances)</div>
          <input type="file" id="orth-dcm-upload" accept=".dcm,application/dicom" />
          <span class="muted" style="font-size:12px;">Sends a real binary DICOM file over HTTP to Orthanc and pulls it straight into the Worklist.</span>
        </div>
        <div class="kv-box" style="display:flex;flex-direction:column;gap:8px;">
          <div class="kv-k emerald">FIRE REAL DICOM C-ECHO (POST /modalities/CT_ER_01/echo)</div>
          <button class="btn success" id="btn-orth-echo">⚡ Trigger Real Orthanc C-ECHO</button>
          <span class="muted" style="font-size:12px;">Executes a genuine DICOM network association handshake from Orthanc!</span>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Close</button>
    </div>
  `);const e=document.getElementById("orth-result-text");document.getElementById("m-close").onclick=f,document.getElementById("m-cancel").onclick=f,document.getElementById("btn-orth-test").onclick=async()=>{const r=document.getElementById("orth-url").value.trim();S.setBaseUrl(r),e.textContent=`Connecting to ${r}/system ...`;try{const i=await S.connect(),l=await S.getStudiesExpanded();o.studies=[...l,...o.studies.filter(m=>!m.isLiveOrthanc)],s&&(s.textContent=`Live: ${i.DicomAet}`),e.innerHTML=`<span class="emerald">✓ LIVE CONNECTED: ${i.Name} (Orthanc v${i.Version} · AE: ${i.DicomAet}) — Synced ${l.length} live DICOM studies!</span>`,y("ORTHANC","INFO",`Connected to LIVE Orthanc v${i.Version} (${i.DicomAet}) — synced ${l.length} real DICOM studies.`),T(),$()}catch(i){S.connected=!1,s&&(s.textContent="Orthanc: Simulated"),e.innerHTML=`<span class="amber">Could not reach live Orthanc at "${r}" (${i.message}). Run <code>docker compose up -d</code> locally for live mode; staying in Simulation Mode seamlessly.</span>`,y("ORTHANC","WARN",`Live Orthanc unreachable at ${r} (${i.message}) — using Simulation Mode.`)}},document.getElementById("orth-dcm-upload").addEventListener("change",async r=>{const i=r.target.files[0];if(i)try{const l=await S.uploadDicomFile(i),m=await S.getStudiesExpanded();o.studies=[...m,...o.studies.filter(t=>!t.isLiveOrthanc)],e.innerHTML=`<span class="emerald">✓ Uploaded real DICOM "${i.name}" to Orthanc (Instance ID: ${l.ID}) &amp; added to live Worklist!</span>`,y("ORTHANC","INFO",`POST /instances uploaded "${i.name}" to live Orthanc (${l.ID}).`),T(),$()}catch(l){e.innerHTML=`<span class="red">Upload failed: ${l.message}. Connect a live Orthanc server first.</span>`}}),document.getElementById("btn-orth-echo").onclick=async()=>{try{const r=await S.dicomEcho("CT_ER_01");e.innerHTML=`<span class="emerald">✓ REAL DICOM C-ECHO PASSED (Orthanc -> CT_ER_01 · ${r}ms · 0x0000 Success)!</span>`,y("ORTHANC","INFO",`Live Orthanc DICOM C-ECHO -> CT_ER_01 PASSED (${r}ms).`)}catch(r){e.innerHTML=`<span class="amber">C-ECHO failed: ${r.message}. Start local Orthanc via docker compose up -d first.</span>`}}}var ee;(ee=document.getElementById("btn-orthanc-connect"))==null||ee.addEventListener("click",Ce);document.querySelectorAll(".nav-item").forEach(s=>{s.addEventListener("click",()=>se(s.dataset.tab))});document.getElementById("btn-toggle-missions").addEventListener("click",()=>{te.classList.toggle("hidden")});document.getElementById("btn-hide-missions").addEventListener("click",()=>{te.classList.add("hidden")});document.getElementById("btn-reset-sim").addEventListener("click",()=>{localStorage.removeItem(q),o=V(),Y(),T(),K(),$(),y("SYSTEM","INFO","Shift simulator reset — all 6 Day-1 incidents re-armed.")});function ie(){const s=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});document.getElementById("win-clock").textContent=`${s} · Windows 11 Enterprise`}ie();setInterval(ie,15e3);const U=window.location.hash.replace("#","");["studies","exceptions","modalities","hl7","protocols","security","downtime","shell","docs","readiness"].includes(U)&&(o.activeTab=U,document.querySelectorAll(".nav-item").forEach(s=>{s.classList.toggle("active",s.dataset.tab===U)}));Y();T();K();$();
