export function renderPoliticiansList(politicians) {
    let html = `<h2>ทำเนียบนักการเมือง</h2><div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px;">`;
    politicians.forEach(pol => {
        html += `
           <div class="card" style="text-align:center; cursor:pointer;" onclick="window.app.router('politicianDetail', ${pol.id})">
               <h3>${pol.name}</h3>
               <p>${pol.party}</p>
               <small>รหัส: ${pol.id}</small>
           </div>
        `;
    });
    html += `</div>`;
    return html;
}

export function renderPoliticianDetail(politician, promises, getStatusClass) {
    let promisesHtml = promises.map(p => `
        <li>
            ${p.detail} <span class="status-badge ${getStatusClass(p.status)}">${p.status}</span>
            <a href="#" onclick="window.app.router('detail', ${p.id})">ดู</a>
        </li>
    `).join('');
    
    return `
        <button onclick="window.app.router('politicians')" style="margin-bottom:10px;">&larr; กลับหน้ารวม</button>
        <div class="card">
            <h2>${politician.name}</h2>
            <p>สังกัด: ${politician.party}</p>
            <p>รหัสประจำตัว: ${politician.id}</p>
            <hr>
            <h3>คำสัญญาทั้งหมด (${promises.length})</h3>
            <ul>${promisesHtml}</ul>
        </div>
    `;
}