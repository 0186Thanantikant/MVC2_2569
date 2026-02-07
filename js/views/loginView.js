export function renderLogin() {
    return `
        <div class="card" style="max-width: 400px; margin: 50px auto; text-align: center;">
            <h2>เข้าสู่ระบบ</h2>
            <p>พิมพ์ <b>admin</b> เพื่อเป็นผู้ดูแลระบบ หรือชื่ออื่นเพื่อเป็นผู้ใช้ทั่วไป</p>
            <div class="form-group">
                <input type="text" id="username" placeholder="Username">
            </div>
            <button class="btn" onclick="window.app.handleLogin()">Login</button>
        </div>
    `;
}