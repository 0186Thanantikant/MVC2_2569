export function renderHome(promises, getStatusClass) {
    let html = `<h2>รายการคำสัญญาทั้งหมด</h2>`;
    if (promises.length === 0) html += `<p>ไม่พบข้อมูล</p>`;
    
    promises.forEach(p => {
        html += `
            <div class="card">
                <h3>${p.detail} <span class="status-badge ${getStatusClass(p.status)}">${p.status}</span></h3>
                <p class="text-muted">เสนอโดย: <b>${p.politicianName}</b> (${p.party}) | เมื่อ: ${p.date}</p>
                <button class="btn" style="background:#17a2b8" onclick="window.app.router('detail', ${p.id})">ดูรายละเอียด</button>
            </div>
        `;
    });
    return html;
}