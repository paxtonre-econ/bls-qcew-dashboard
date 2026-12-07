import { useState, useEffect } from "react";

const AREAS = [
  { label: "Cook County, IL", fips: "17031" },
  { label: "Los Angeles County, CA", fips: "06037" },
  { label: "New York County, NY", fips: "36061" },
  { label: "Washington, DC", fips: "11000" },
  { label: "Bronx County, NY", fips: "36005" },
  { label: "Kings County, NY", fips: "36047" },
  { label: "Queens County, NY", fips: "36081" },
  { label: "Richmond County, NY", fips: "36085" },
  { label: "Maryland", fips: "24000" },
  { label: "New York (state)", fips: "36000" },
  { label: "California (state)", fips: "06000" },
  { label: "Illinois (state)", fips: "17000" },
  { label: "Ohio (state)", fips: "39000" },
  { label: "Florida (state)", fips: "12000" },
  { label: "Colorado (state)", fips: "08000" },
  { label: "Massachusetts (state)", fips: "25000" },
  { label: "Bergen County, NJ", fips: "34003" },
  { label: "Burlington County, NJ", fips: "34005" },
  { label: "Camden County, NJ", fips: "34007" },
  { label: "Essex County, NJ", fips: "34013" },
  { label: "Gloucester County, NJ", fips: "34015" },
  { label: "Hudson County, NJ", fips: "34017" },
  { label: "Hunterdon County, NJ", fips: "34019" },
  { label: "Mercer County, NJ", fips: "34021" },
  { label: "Middlesex County, NJ", fips: "34023" },
  { label: "Morris County, NJ", fips: "34027" },
  { label: "Passaic County, NJ", fips: "34031" },
  { label: "Sussex County, NJ", fips: "34037" },
  { label: "Union County, NJ", fips: "34039" },
  { label: "Warren County, NJ", fips: "34041" },
  { label: "Allegany County, NY", fips: "36003" },
  { label: "Bronx County, NY", fips: "36005" },
  { label: "Broome County, NY", fips: "36007" },
  { label: "Cattaraugus County, NY", fips: "36009" },
  { label: "Chautauqua County, NY", fips: "36013" },
  { label: "Chemung County, NY", fips: "36015" },
  { label: "Delaware County, NY", fips: "36025" },
  { label: "Kings County, NY", fips: "36047" },
  { label: "New York County, NY", fips: "36061" },
  { label: "Orange County, NY", fips: "36071" },
  { label: "Queens County, NY", fips: "36081" },
  { label: "Richmond County, NY", fips: "36085" },
  { label: "Rockland County, NY", fips: "36087" },
  { label: "Steuben County, NY", fips: "36101" },
  { label: "Sullivan County, NY", fips: "36105" },
  { label: "Tioga County, NY", fips: "36107" },
  { label: "Westchester County, NY", fips: "36119" },
  { label: "Bradford County, PA", fips: "42015" },
  { label: "Bucks County, PA", fips: "42017" },
  { label: "Chester County, PA", fips: "42029" },
  { label: "Delaware County, PA", fips: "42045" },
  { label: "Erie County, PA", fips: "42049" },
  { label: "McKean County, PA", fips: "42083" },
  { label: "Monroe County, PA", fips: "42089" },
  { label: "Northampton County, PA", fips: "42095" },
  { label: "Philadelphia County, PA", fips: "42101" },
  { label: "Pike County, PA", fips: "42103" },
  { label: "Potter County, PA", fips: "42105" },
  { label: "Susquehanna County, PA", fips: "42115" },
  { label: "Tioga County, PA", fips: "42117" },
  { label: "Warren County, PA", fips: "42123" },
  { label: "Wayne County, PA", fips: "42127" },
  { label: "Missouri (state)", fips: "29000" },
  { label: "Oklahoma (state)", fips: "40000" },
  { label: "Nebraska (state)", fips: "31000" },
  { label: "Boulder County, CO", fips: "08013" },
  { label: "Denver County, CO", fips: "08031" },
  { label: "Arizona (state)", fips: "04000" },
  { label: "Coconino County, AZ", fips: "04005" },
  { label: "US TOTAL", fips: "US000" },
  { label: "Kings County, WA", fips: "US000" },
];

const INDUSTRIES = [
  { label: "Full-Service Restaurants (722511)", code: "722511" },
  { label: "Food Services & Drinking Places (722)", code: "722" },
  { label: "Limited-Service Eating Places (722513)", code: "722513" },
  { label: "Restaurants and Other Eating Places (7225)", code: "7225" },
  { label: "Drinking Places (Alcoholic Beverages) (722410)", code: "722410" },
  { label: "Accommodation and Food Services (72)", code: "72" },
  { label: "Accommodation (721)", code: "721" },
  { label: "Traveler Accommodation (7211)", code: "7211" },
  { label: "Hotels & Motels (721110)", code: "721110" },
  { label: "Total private (10)", code: "10" },
  { label: "Agriculture, Forestry, Fishing and Hunting (11)", code: "11" },
  { label: "Utilities (22)", code: "22" },
  { label: "Construction (23)", code: "23" },
  { label: "Manufacturing (31-33)", code: "31-33" },
  { label: "Wholesale Trade (42)", code: "42" },
  { label: "Retail Trade (44-45)", code: "44-45" },
  { label: "Transportation and Warehousing (48-49)", code: "48-49" },
  { label: "Information (51)", code: "51" },
  { label: "Finance and Insurance (52)", code: "52" },
  { label: "Real Estate and Rental and Leasing (53)", code: "53" },
  { label: "Professional, Scientific, and Technical Services (54)", code: "54" },
  { label: "Management of Companies and Enterprises (55)", code: "55" },
  { label: "Administrative and Support and Waste Management and Remediation Services (56)", code: "56" },
  { label: "Educational Services (61)", code: "61" },
  { label: "Health Care and Social Assistance (62)", code: "62" },
  { label: "Arts, Entertainment, and Recreation (71)", code: "71" },
  { label: "Accommodation and Food Services (72)", code: "72" },
  { label: "Other Services (except Public Administration) (81)", code: "81" },
  { label: "Public Administration (92)", code: "92" },
];

export default function BLSDashboard() {
  const [selectedArea, setSelectedArea] = useState(AREAS[0]);
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0]);
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedQuarter, setSelectedQuarter] = useState("all");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [debugInfo, setDebugInfo] = useState(null);
  const [lastFetched, setLastFetched] = useState(null);

  const fetchData = async (area, industry) => {
    setLoading(true);
    setError(null);
    setDebugInfo(null);
    const results = [];
    const currentYear = new Date().getFullYear();

    const quarters = [];
    for (let y = 2010; y <= currentYear; y++) {
      for (let q = 1; q <= 4; q++) {
        quarters.push({ year: y, quarter: q });
      }
    }

    let found = 0;

    const codes = industry.codes ?? [industry.code];

    for (const { year, quarter } of quarters) {
      for (const code of codes) {
  const url = `/cewdata/cew/data/api/${year}/${quarter}/industry/${code.replace("-", "_")}.csv`;

      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        if (text.trim().startsWith("<")) continue;

        const lines = text.trim().split("\n");
        const headers = lines[0].split(",").map(h => h.trim().replace(/"/g, "").toLowerCase());

        for (const line of lines.slice(1)) {
          const vals = line.split(",").map(v => v.trim().replace(/"/g, ""));
          const row = {};
          headers.forEach((h, i) => row[h] = vals[i] || "");

          const rowArea = (row.area_fips || "").trim();
          const rowOwn = (row.own_code || "").trim();

          if (rowArea === area.fips && rowOwn === "5") {
            results.push({ year, quarter, ...row });
            found++;
          }
        }
      } catch (e) {
        // skip
      }
    }}

    const industryLabel = industry.label;

    setDebugInfo({
  searchedFips: area.fips,
  searchedIndustry: industryLabel,
  matchCount: found
});

if (results.length === 0) {
  setError(`No data found for ${industryLabel} in ${area.label}. BLS may suppress this combination.`);
}

    setData(results.sort((a, b) => a.year !== b.year ? a.year - b.year : a.quarter - b.quarter));
    setLastFetched(new Date());
    setLoading(false);
  };

  useEffect(() => { fetchData(selectedArea, selectedIndustry); }, []);

  const latest = data[data.length - 1];
  const prev = data[data.length - 2];

  const filteredData = data.filter(row =>
  (selectedYear === "all" || String(row.year) === String(selectedYear)) &&
  (selectedQuarter === "all" || String(row.quarter) === String(selectedQuarter))
);

  const pct = (a, b, field) => {
    const va = parseFloat(a?.[field]);
    const vb = parseFloat(b?.[field]);
    if (!va || !vb || isNaN(va) || isNaN(vb)) return null;
    return (((va - vb) / vb) * 100).toFixed(1);
  };

  const fmt = (n) => {
    const v = parseInt(n);
    return (!n || isNaN(v)) ? "—" : v.toLocaleString();
  };
  const fmtWage = (n) => {
    const v = parseInt(n);
    return (!n || isNaN(v)) ? "—" : "$" + v.toLocaleString();
  };
  const fmtM = (n) => {
    const v = parseInt(n);
    return (!n || isNaN(v)) ? "—" : "$" + (v / 1e6).toFixed(2) + "M";
  };

  const Chip = ({ change }) => (
    <span style={{
      fontSize: 10, padding: "2px 6px", borderRadius: 3, marginLeft: 6,
      background: change === null ? "#1e293b" : parseFloat(change) >= 0 ? "#0d3a1e" : "#3a0d0d",
      color: change === null ? "#64748b" : parseFloat(change) >= 0 ? "#4ade80" : "#f87171",
      fontFamily: "monospace"
    }}>
      {change === null ? "N/A" : `${parseFloat(change) >= 0 ? "+" : ""}${change}%`}
    </span>
  );

  const currentYear = new Date().getFullYear();
  const yearOptions = [];
  for (let y = currentYear; y >= 2014; y--) {
    yearOptions.push(y);
  }
const downloadFile = (format) => {
  const headers = ["Period", "Establishments", "Mo 1 Employment", "Mo 2 Employment", "Mo 3 Employment", "Total Quarterly Wages", "Avg Weekly Wage"];
  const rows = [...filteredData].reverse().map(row => [
    `Q${row.quarter} ${row.year}`,
    row.qtrly_estabs || "",
    row.month1_emplvl || "",
    row.month2_emplvl || "",
    row.month3_emplvl || "",
    row.total_qtrly_wages || "",
    row.avg_wkly_wage || "",
  ]);

  if (format === "csv") {
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `QCEW_${selectedArea.label}_${selectedIndustry.label}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  } else {
    // XLSX — build a minimal valid Excel XML file
    const xmlRows = [headers, ...rows].map(r =>
      `<Row>${r.map(c => `<Cell><Data ss:Type="String">${String(c).replace(/&/g,"&amp;").replace(/</g,"&lt;")}</Data></Cell>`).join("")}</Row>`
    ).join("");
    const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="QCEW Data"><Table>${xmlRows}</Table></Worksheet></Workbook>`;
    const blob = new Blob([xml], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `QCEW_${selectedArea.label}_${selectedIndustry.label}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  }
};
  return (
    <div style={{
      background: "#080c14", minHeight: "100vh", color: "#e2e8f0",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace", padding: "24px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=IBM+Plex+Sans:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        select { appearance: none; }
        select option { background: #111827; }
        .row-hover:hover { background: rgba(251,191,36,0.05) !important; }
        .kpi:hover { border-color: #fbbf24 !important; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #fbbf24", paddingBottom: 14, marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 10, color: "#fbbf24", letterSpacing: 3, fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 700 }}>BLS · QCEW</span>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, fontFamily: "'IBM Plex Sans',sans-serif", color: "#fff" }}>
            Labor Market Intelligence
          </h1>
          <span style={{ fontSize: 10, color: "#475569", marginLeft: "auto" }}>
            {lastFetched ? `fetched ${lastFetched.toLocaleTimeString()}` : ""}
          </span>
        </div>
        <p style={{ margin: "5px 0 0", fontSize: 10, color: "#475569" }}>
          Quarterly Census of Employment &amp; Wages · Private Sector · County Level
        </p>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        <div style={{ flex: "1 1 180px" }}>
          <label style={{ display: "block", fontSize: 9, color: "#fbbf24", letterSpacing: 2, marginBottom: 5 }}>GEOGRAPHY</label>
          <select value={selectedArea.fips} onChange={e => setSelectedArea(AREAS.find(x => x.fips === e.target.value))}
            style={{ width: "100%", background: "#0f172a", border: "1px solid #1e293b", color: "#e2e8f0", padding: "9px 12px", fontSize: 12, borderRadius: 6, fontFamily: "inherit" }}>
            {AREAS.map(a => <option key={a.fips} value={a.fips}>{a.label}</option>)}
          </select>
        </div>
        <div style={{ flex: "2 1 220px" }}>
          <label style={{ display: "block", fontSize: 9, color: "#fbbf24", letterSpacing: 2, marginBottom: 5 }}>INDUSTRY (NAICS)</label>
          <select value={selectedIndustry.code ?? selectedIndustry.codes?.[0]} onChange={e => setSelectedIndustry(INDUSTRIES.find(x => (x.code ?? x.codes?.[0]) === e.target.value))}
            style={{ width: "100%", background: "#0f172a", border: "1px solid #1e293b", color: "#e2e8f0", padding: "9px 12px", fontSize: 12, borderRadius: 6, fontFamily: "inherit" }}>
            {INDUSTRIES.map(i => <option key={i.code ?? i.codes?.[0]} value={i.code ?? i.codes?.[0]}>{i.label}</option>)}
          </select>
        </div>
        <div style={{ flex: "1 1 100px" }}>
          <label style={{ display: "block", fontSize: 9, color: "#fbbf24", letterSpacing: 2, marginBottom: 5 }}>YEAR</label>
          <select value={selectedYear} onChange={e => setSelectedYear(e.target.value)}
            style={{ width: "100%", background: "#0f172a", border: "1px solid #1e293b", color: "#e2e8f0", padding: "9px 12px", fontSize: 12, borderRadius: 6, fontFamily: "inherit" }}>
            <option value="all">All</option>
            {yearOptions.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div style={{ flex: "1 1 100px" }}>
          <label style={{ display: "block", fontSize: 9, color: "#fbbf24", letterSpacing: 2, marginBottom: 5 }}>QUARTER</label>
          <select value={selectedQuarter} onChange={e => setSelectedQuarter(e.target.value)}
            style={{ width: "100%", background: "#0f172a", border: "1px solid #1e293b", color: "#e2e8f0", padding: "9px 12px", fontSize: 12, borderRadius: 6, fontFamily: "inherit" }}>
            <option value="all">All</option>
            <option value="1">Q1</option>
            <option value="2">Q2</option>
            <option value="3">Q3</option>
            <option value="4">Q4</option>
          </select>
        </div>
        <div style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end" }}>
          <button onClick={() => fetchData(selectedArea, selectedIndustry)} disabled={loading}
            style={{
              background: loading ? "#1e293b" : "#fbbf24", color: loading ? "#64748b" : "#000",
              border: "none", padding: "9px 18px", fontSize: 11, fontFamily: "inherit",
              fontWeight: 700, borderRadius: 6, cursor: loading ? "not-allowed" : "pointer", letterSpacing: 1
            }}>
            {loading ? "LOADING..." : "↻ REFRESH"}
          </button>
        </div>
      </div>

      {/* Debug */}
      {debugInfo && (
        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 6, padding: "10px 14px", marginBottom: 16, fontSize: 10, color: "#64748b" }}>
          <span style={{ color: "#94a3b8" }}>DEBUG</span> · FIPS: <span style={{ color: "#fbbf24" }}>{debugInfo.searchedFips}</span> ·
          NAICS: <span style={{ color: "#fbbf24" }}>{debugInfo.searchedIndustry}</span> ·
          Matches: <span style={{ color: debugInfo.matchCount > 0 ? "#4ade80" : "#f87171" }}>{debugInfo.matchCount}</span>
        </div>
      )}

      {error && (
        <div style={{ background: "#1c0a0a", border: "1px solid #7f1d1d", borderRadius: 8, padding: "14px 18px", marginBottom: 20, fontSize: 12, color: "#fca5a5" }}>
          ⚠ {error}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
          <div style={{ fontSize: 12, letterSpacing: 3 }}>FETCHING BLS DATA...</div>
        </div>
      )}

      {!loading && !error && latest && (
        <>
          {/* KPI Cards — always show latest overall data */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, marginBottom: 20 }}>
            {[
              { label: "AVG MONTHLY EMPLOYMENT", value: fmt(latest.month3_emplvl), field: "month3_emplvl" },
              { label: "ESTABLISHMENTS", value: fmt(latest.qtrly_estabs), field: "qtrly_estabs" },
              { label: "TOTAL QUARTERLY WAGES", value: fmtM(latest.total_qtrly_wages), field: "total_qtrly_wages" },
              { label: "AVG WEEKLY WAGE", value: fmtWage(latest.avg_wkly_wage), field: "avg_wkly_wage" },
            ].map(kpi => (
              <div key={kpi.label} className="kpi" style={{
                background: "#0f172a", border: "1px solid #1e293b", borderRadius: 8,
                padding: "14px 16px", transition: "border-color 0.2s"
              }}>
                <div style={{ fontSize: 8, color: "#475569", letterSpacing: 2, marginBottom: 8 }}>{kpi.label}</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: "#f8fafc" }}>{kpi.value}</div>
                <div style={{ marginTop: 4, fontSize: 10, color: "#475569" }}>
                  QoQ <Chip change={pct(latest, prev, kpi.field)} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 10, color: "#64748b", marginBottom: 8 }}>
            Latest: Q{latest.quarter} {latest.year} · {selectedArea.label} · {selectedIndustry.label}
            {(selectedYear !== "all" || selectedQuarter !== "all") && (
              <span style={{ color: "#fbbf24", marginLeft: 8 }}>
                · Filtered: {selectedYear !== "all" ? selectedYear : "all years"} {selectedQuarter !== "all" ? `Q${selectedQuarter}` : "all quarters"}
              </span>
            )}
          </div>

          {/* Table */}
          <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 8, overflow: "hidden" }}>
            <div style={{ padding: "12px 18px", borderBottom: "1px solid #1e293b", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
  <span style={{ fontSize: 10, color: "#64748b", letterSpacing: 2 }}>QUARTERLY TIME SERIES</span>
  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
    <span style={{ fontSize: 10, color: "#475569" }}>{filteredData.length} periods</span>
    <button onClick={() => downloadFile("csv")}
      style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", padding: "4px 10px", fontSize: 10, borderRadius: 4, cursor: "pointer", fontFamily: "inherit", letterSpacing: 1 }}>
      ↓ CSV
    </button>
    <button onClick={() => downloadFile("xlsx")}
      style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", padding: "4px 10px", fontSize: 10, borderRadius: 4, cursor: "pointer", fontFamily: "inherit", letterSpacing: 1 }}>
      ↓ XLSX
    </button>
  </div>
</div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: "#080c14" }}>
                    {["PERIOD", "ESTABS", "MO 1 EMP", "MO 2 EMP", "MO 3 EMP", "TOTAL WAGES", "AVG WEEKLY WAGE"].map(h => (
                      <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontSize: 9, color: "#fbbf24", letterSpacing: 2, fontWeight: 600, borderBottom: "1px solid #1e293b", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredData.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ padding: "24px", textAlign: "center", color: "#475569", fontSize: 12 }}>
                        No data matches the selected filters
                      </td>
                    </tr>
                  ) : (
                    [...filteredData].reverse().map((row, i) => (
                      <tr key={i} className="row-hover" style={{ borderBottom: "1px solid #0f172a", background: i === 0 ? "rgba(251,191,36,0.06)" : "transparent" }}>
                        <td style={{ padding: "10px 14px", color: i === 0 ? "#fbbf24" : "#64748b", whiteSpace: "nowrap" }}>Q{row.quarter} {row.year}{i === 0 ? " ●" : ""}</td>
                        <td style={{ padding: "10px 14px", color: "#e2e8f0" }}>{fmt(row.qtrly_estabs)}</td>
                        <td style={{ padding: "10px 14px", color: "#e2e8f0" }}>{fmt(row.month1_emplvl)}</td>
                        <td style={{ padding: "10px 14px", color: "#e2e8f0" }}>{fmt(row.month2_emplvl)}</td>
                        <td style={{ padding: "10px 14px", color: "#e2e8f0" }}>{fmt(row.month3_emplvl)}</td>
                        <td style={{ padding: "10px 14px", color: "#e2e8f0" }}>{fmtM(row.total_qtrly_wages)}</td>
                        <td style={{ padding: "10px 14px", color: "#e2e8f0" }}>{fmtWage(row.avg_wkly_wage)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ marginTop: 12, fontSize: 9, color: "#334155", textAlign: "right" }}>
            Source: U.S. Bureau of Labor Statistics · QCEW Open Data · Releases ~5 months after quarter end
          </div>
        </>
      )}
    </div>
  );
}