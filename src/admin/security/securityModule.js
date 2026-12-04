// User Access Provisioning (Active Directory / RBAC) & HIPAA VIP Chart Audit Module

export const RBAC_ROLES = {
  Radiologist: {
    adGroup: 'SG_PACS_RADIOLOGISTS',
    perms: 'Diagnostic View, Hanging Protocols, Sign Reports (ORU), Prior Prefetch',
  },
  Cardiologist: {
    adGroup: 'SG_CPACS_CARDIOLOGY',
    perms: 'CPACS Cine View, DICOM SR Measurements, Sign Cardiology Reports (Cupid)',
  },
  'Imaging Technologist': {
    adGroup: 'SG_RAD_TECHNOLOGISTS',
    perms: 'MWL Query, Modality QA/Upload, Limited View (NO Sign Report, NO Delete)',
  },
  'ER Referring Physician': {
    adGroup: 'SG_CLINICAL_VIEW_ONLY',
    perms: 'Read-Only Enterprise EHR Viewer (NO Diagnostic Editing, NO Admin)',
  },
  'PACS Administrator': {
    adGroup: 'SG_IS_PACS_ADMINS',
    perms: 'Modality Config, Exception Queue Merge/Split, HL7 Monitor, HIPAA Audits',
  },
};

export function renderSecurityTab(container, state, { logAudit, openModal, closeModal, onStateChange }) {
  const auditSearch = state._hipaaSearch || '';
  const filteredAudit = state.hipaaAudit.filter((ev) => {
    const q = auditSearch.toLowerCase().trim();
    if (!q) return true;
    return `${ev.time} ${ev.user} ${ev.role} ${ev.mrn} ${ev.patient} ${ev.action} ${ev.workstation} ${ev.note}`
      .toLowerCase()
      .includes(q);
  });

  const staleCount = state.users.filter((u) => u.hrStatus === 'TERMINATED' && u.pacsStatus === 'ACTIVE').length;
  const openViolations = state.hipaaAudit.filter((ev) => ev.suspicious && !ev.escalated).length;

  container.innerHTML = `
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
        <span class="pill ${staleCount > 0 ? 'error' : 'online'}">${staleCount > 0 ? `${staleCount} STALE TERMINATED ACCOUNT` : 'AD SYNC COMPLIANT'}</span>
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
            ${state.users
              .map((u) => {
                const isViolation = u.hrStatus === 'TERMINATED' && u.pacsStatus === 'ACTIVE';
                return `
                <tr class="${isViolation ? 'selected' : ''}">
                  <td><strong>${u.fullName}</strong><br /><span class="mono muted" style="font-size:12.5px;">${u.username} · ${u.dept}</span></td>
                  <td><span class="pill ct">${u.role}</span><br /><span class="mono muted" style="font-size:12px;">${u.adGroup}</span></td>
                  <td style="font-size:13px;color:var(--text-dim);">${u.perms}</td>
                  <td><span class="pill ${u.hrStatus === 'TERMINATED' ? 'error' : 'online'}">${u.hrStatus}</span></td>
                  <td><span class="pill ${u.pacsStatus === 'ACTIVE' ? (isViolation ? 'error' : 'online') : 'unread'}">${u.pacsStatus}</span></td>
                  <td>
                    ${
                      u.pacsStatus === 'ACTIVE'
                        ? `<button class="small-btn ${isViolation ? 'primary' : ''} btn-toggle-user" data-uid="${u.id}">🔒 Disable Account</button>`
                        : `<button class="small-btn btn-toggle-user" data-uid="${u.id}">Re-Enable</button>`
                    }
                  </td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Section 2: HIPAA VIP Patient Access Audit ("Who opened this VIP patient's chart?") -->
    <div class="card">
      <div class="card-head">
        <span>HIPAA Access &amp; Break-the-Glass Audit Log</span>
        <div class="toolbar">
          <span class="pill ${openViolations > 0 ? 'error' : 'online'}">${openViolations > 0 ? `${openViolations} UNREVIEWED VIP ANOMALY` : 'ALL ANOMALIES ESCALATED'}</span>
          <button class="small-btn" id="btn-filter-vip">🔍 Filter VIP (MRN-990011)</button>
          <button class="small-btn primary" id="btn-export-hipaa">⬇ Export HIPAA Audit CSV</button>
        </div>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <input type="search" id="inp-hipaa-search" placeholder="Search by Patient MRN (e.g., MRN-990011), Username, Role, or Action..." value="${auditSearch}" style="flex:1;min-width:260px;" />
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
              ${filteredAudit
                .map(
                  (ev) => `
                <tr class="${ev.suspicious && !ev.escalated ? 'selected' : ''}">
                  <td class="mono muted">${ev.time}</td>
                  <td><strong>${ev.user}</strong><br /><span class="muted" style="font-size:12.5px;">${ev.role}</span></td>
                  <td><strong>${ev.patient}</strong><br /><span class="mono ${ev.vip ? 'amber' : 'blue'}" style="font-size:12.5px;">${ev.mrn}${ev.vip ? ' · VIP' : ''}</span></td>
                  <td><span class="pill ${ev.suspicious ? 'error' : 'ct'}">${ev.action}</span><br /><span class="mono muted" style="font-size:12px;">${ev.workstation}</span></td>
                  <td style="font-size:13px;color:${ev.suspicious ? '#fecdd3' : 'var(--text-dim)'};">${ev.note}</td>
                  <td>
                    ${
                      ev.suspicious
                        ? ev.escalated
                          ? `<span class="pill online">✓ LOCKED &amp; ESCALATED</span>`
                          : `<button class="small-btn primary btn-escalate-hipaa" data-evid="${ev.id}">🚩 Lock &amp; Report to Privacy Officer</button>`
                        : `<span class="pill online">AUTHORIZED</span>`
                    }
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById('inp-hipaa-search').addEventListener('input', (e) => {
    state._hipaaSearch = e.target.value;
    renderSecurityTab(container, state, { logAudit, openModal, closeModal, onStateChange });
  });

  document.getElementById('btn-filter-vip').addEventListener('click', () => {
    state._hipaaSearch = 'MRN-990011';
    renderSecurityTab(container, state, { logAudit, openModal, closeModal, onStateChange });
  });

  document.getElementById('btn-sync-ad').addEventListener('click', () => {
    logAudit('AD-SYNC', 'INFO', 'Polled Active Directory LDAP (emc.local) — verified security group memberships; 1 terminated HR account flagged.');
  });

  document.getElementById('btn-export-hipaa').addEventListener('click', () => {
    const headers = ['Timestamp', 'Username', 'Role', 'Patient', 'MRN', 'VIP', 'Action', 'Workstation', 'Justification', 'Escalated'];
    const csvRows = [
      headers.join(','),
      ...filteredAudit.map((r) =>
        [r.time, r.user, r.role, r.patient, r.mrn, r.vip ? 'YES' : 'NO', r.action, r.workstation, r.note, r.escalated ? 'YES' : 'NO']
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Eisenhower_HIPAA_PACS_Audit_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    logAudit('HIPAA', 'INFO', `Exported HIPAA Access Audit CSV (${filteredAudit.length} records) for Privacy Officer.`);
  });

  container.querySelectorAll('.btn-toggle-user').forEach((btn) => {
    btn.addEventListener('click', () => {
      const u = state.users.find((x) => x.id === btn.dataset.uid);
      if (!u) return;
      u.pacsStatus = u.pacsStatus === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';
      logAudit('AD/RBAC', 'INFO', `${u.pacsStatus === 'DISABLED' ? 'Disabled' : 'Re-enabled'} PACS account ${u.username} (${u.fullName} · ${u.adGroup}).`);
      onStateChange();
      renderSecurityTab(container, state, { logAudit, openModal, closeModal, onStateChange });
    });
  });

  container.querySelectorAll('.btn-escalate-hipaa').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ev = state.hipaaAudit.find((x) => x.id === btn.dataset.evid);
      if (!ev) return;
      ev.escalated = true;
      const offendingUser = state.users.find((u) => u.username === ev.user);
      if (offendingUser) offendingUser.pacsStatus = 'LOCKED (HIPAA)';
      logAudit('HIPAA', 'WARN', `Locked account ${ev.user} & filed HIPAA Privacy Incident for unauthorized VIP chart view (${ev.mrn}).`);
      onStateChange();
      renderSecurityTab(container, state, { logAudit, openModal, closeModal, onStateChange });
    });
  });

  document.getElementById('btn-provision-user').addEventListener('click', () => {
    openModal(`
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
              ${Object.keys(RBAC_ROLES).map((r) => `<option value="${r}" ${r === 'Cardiologist' ? 'selected' : ''}>${r}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="kv-box" id="nu-preview"></div>
      </div>
      <div class="modal-foot">
        <button class="btn" id="m-cancel">Cancel</button>
        <button class="btn primary" id="m-save-user">✓ Provision &amp; Sync to AD</button>
      </div>
    `);

    const roleSel = document.getElementById('nu-role');
    const preview = document.getElementById('nu-preview');
    const updatePrev = () => {
      const info = RBAC_ROLES[roleSel.value];
      preview.innerHTML = `<div class="kv-k emerald">AUTO-ASSIGNED AD GROUP: ${info.adGroup}</div><div class="kv-v" style="font-weight:400;">${info.perms}</div>`;
    };
    updatePrev();
    roleSel.addEventListener('change', updatePrev);

    document.getElementById('m-close').onclick = closeModal;
    document.getElementById('m-cancel').onclick = closeModal;
    document.getElementById('m-save-user').onclick = () => {
      const fullName = document.getElementById('nu-name').value.trim();
      const username = document.getElementById('nu-user').value.trim();
      const dept = document.getElementById('nu-dept').value.trim();
      const role = roleSel.value;
      const info = RBAC_ROLES[role];
      if (!fullName || !username) return;

      state.users.unshift({
        id: `usr-${Date.now()}`,
        username,
        fullName,
        dept,
        role,
        adGroup: info.adGroup,
        perms: info.perms,
        hrStatus: 'ACTIVE',
        pacsStatus: 'ACTIVE',
      });
      logAudit('AD/RBAC', 'INFO', `Provisioned ${username} (${fullName}) into ${info.adGroup} with least-privilege ${role} permissions.`);
      closeModal();
      onStateChange();
      renderSecurityTab(container, state, { logAudit, openModal, closeModal, onStateChange });
    };
  });
}
