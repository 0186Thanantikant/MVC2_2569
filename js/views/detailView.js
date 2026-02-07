export function renderDetail(promise, isAdmin, getStatusClass) {
    if (!promise) return `<p>ไม่พบคำสัญญา</p>`;
    
    let updateBtn = '';
    if (isAdmin && promise.status !== 'เงียบหาย') {
        updateBtn = `<button class="btn" onclick="window.app.router('update', ${promise.id})">+ อัปเดตความคืบหน้า</button>`;
    } else if (isAdmin && promise.status === 'เงียบหาย') {
        updateBtn = `<span style="color:red;">* สถานะเงียบหาย ไม่สามารถอัปเดตได้</span>`;
    }

    let updatesHtml = promise.updates.map(u => `
        <div style="background:#f9f9f9; padding:10px; margin-top:5px; border-left: 3px solid #ccc;">
            <strong>${u.date}:</strong> ${u.detail}
        </div>
    `).join('');

    return `
        <button onclick="window.app.router('home')" style="margin-bottom:10px;">&larr; กลับ</button>
        <div class="card">
            <h2>${promise.detail}</h2>
            <p><strong>สถานะปัจจุบัน:</strong> <span class="status-badge ${getStatusClass(promise.status)}">${promise.status}</span></p>
            <p><strong>นักการเมือง:</strong> ${promise.politicianName} (${promise.party})</p>
            <p><strong>วันที่ประกาศ:</strong> ${promise.date}</p>
            <hr>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>ประวัติความคืบหน้า</h3>
                ${updateBtn}
            </div>
            <div class="update-history">
                ${updatesHtml || '<p>ยังไม่มีการอัปเดต</p>'}
            </div>
        </div>
    `;
}