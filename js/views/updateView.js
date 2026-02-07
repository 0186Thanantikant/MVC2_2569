export function renderUpdateForm(promise) {
    return `
        <button onclick="window.app.router('detail', ${promise.id})" style="margin-bottom:10px;">&larr; ยกเลิก</button>
        <div class="card">
            <h2>อัปเดตความคืบหน้า: "${promise.detail}"</h2>
            <div class="form-group">
                <label>สถานะล่าสุด:</label>
                <select id="newStatus">
                    <option value="ยังไม่เริ่ม" ${promise.status === 'ยังไม่เริ่ม' ? 'selected' : ''}>ยังไม่เริ่ม</option>
                    <option value="กำลังดำเนินการ" ${promise.status === 'กำลังดำเนินการ' ? 'selected' : ''}>กำลังดำเนินการ</option>
                    <option value="สำเร็จ" ${promise.status === 'สำเร็จ' ? 'selected' : ''}>สำเร็จ</option>
                    <option value="เงียบหาย" ${promise.status === 'เงียบหาย' ? 'selected' : ''}>เงียบหาย</option>
                </select>
            </div>
            <div class="form-group">
                <label>รายละเอียดความคืบหน้า:</label>
                <textarea id="updateDetail" rows="4" placeholder="ระบุสิ่งที่ได้ดำเนินการไป..."></textarea>
            </div>
            <button class="btn" onclick="window.app.handleUpdateSubmit(${promise.id})">บันทึกข้อมูล</button>
        </div>
    `;
}