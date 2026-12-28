import "@/styles/internal-details.css";

export const InternalDetails = () => (
  <div id="internal-details-section">
    <p className="id-eyebrow">INTERNAL DETAILS</p>
    <h2>Society Information Hub</h2>
    <p className="id-subtitle">
      Access SOPs, financial reports and important updates — for residents only.
    </p>
    <div className="id-grid">
      <div className="id-card">
        <div className="id-card-icon">📋</div>
        <div className="id-card-title">SOPs & Guidelines</div>
        <div className="id-card-desc">
          Standard operating procedures for maintenance, security, visitor management and common area usage.
        </div>
        <a className="id-btn outline" href="/sops/move-in-move-out.html">Move-In / Move-Out SOP →</a>
      </div>
      <div className="id-card">
        <div className="id-card-icon">💰</div>
        <div className="id-card-title">Financials</div>
        <div className="id-card-desc">
          Monthly and annual financial statements, maintenance collection status, and expense breakdowns.
        </div>
        <a className="id-btn" href="https://iaoa-expense.netlify.app/" target="_blank" rel="noopener">
          Open Financials ↗
        </a>
      </div>
      <div className="id-card">
        <div className="id-card-icon">📢</div>
        <div className="id-card-title">Updates & Notices</div>
        <div className="id-card-desc">
          Latest circulars, AGM minutes, committee decisions and important announcements from the management.
        </div>
        <a className="id-btn outline" href="#notices">View Notices →</a>
      </div>
    </div>
    <hr className="id-divider" />
  </div>
);
