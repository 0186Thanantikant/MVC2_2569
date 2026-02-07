import { Model } from './model.js';
import { renderLogin } from './views/loginView.js';
import { renderHome } from './views/homeView.js';
import { renderDetail } from './views/detailView.js';
import { renderUpdateForm } from './views/updateView.js';
import { renderPoliticiansList, renderPoliticianDetail } from './views/politicianView.js';

class Controller {
    constructor() {
        this.model = new Model();
        this.currentUser = null;
        this.contentDiv = document.getElementById('app-content');
        this.nav = document.getElementById('main-nav');
        this.userDisplay = document.getElementById('user-info');
        
        // เริ่มต้นแอพ
        this.router('login');
    }

    router(route, param = null) {
        this.contentDiv.innerHTML = '';

        if (route !== 'login' && !this.currentUser) {
            this.router('login');
            return;
        }

        if (route === 'login') {
            this.nav.classList.add('hidden');
            this.userDisplay.innerText = '';
            this.contentDiv.innerHTML = renderLogin();
        } else {
            this.nav.classList.remove('hidden');
            
            switch (route) {
                case 'home':
                    const allPromises = this.model.getAllPromises();
                    // ส่ง function getStatusClass ไปให้ view ใช้ด้วย
                    this.contentDiv.innerHTML = renderHome(allPromises, this.getStatusClass);
                    break;
                case 'detail':
                    const promise = this.model.getPromiseById(param);
                    const isAdmin = this.currentUser.role === 'admin';
                    this.contentDiv.innerHTML = renderDetail(promise, isAdmin, this.getStatusClass);
                    break;
                case 'update':
                    if (this.currentUser.role !== 'admin') {
                        alert('คุณไม่มีสิทธิ์เข้าถึงหน้านี้');
                        this.router('home');
                        return;
                    }
                    const pToUpdate = this.model.getPromiseById(param);
                    this.contentDiv.innerHTML = renderUpdateForm(pToUpdate);
                    break;
                case 'politicians':
                    const pols = this.model.getPoliticians();
                    this.contentDiv.innerHTML = renderPoliticiansList(pols);
                    break;
                case 'politicianDetail':
                    const pol = this.model.getPoliticians().find(p => p.id == param);
                    const polPromises = this.model.getPromisesByPolitician(param);
                    this.contentDiv.innerHTML = renderPoliticianDetail(pol, polPromises, this.getStatusClass);
                    break;
            }
        }
    }

    handleLogin() {
        const username = document.getElementById('username').value.trim();
        if (!username) return alert('กรุณากรอกชื่อผู้ใช้งาน');

        if (username.toLowerCase() === 'admin') {
            this.currentUser = { name: 'Admin', role: 'admin' };
        } else {
            this.currentUser = { name: username, role: 'user' };
        }

        this.userDisplay.innerText = `ยินดีต้อนรับ: ${this.currentUser.name} (${this.currentUser.role === 'admin' ? 'ผู้ดูแลระบบ' : 'ประชาชนทั่วไป'})`;
        this.router('home');
    }

    logout() {
        this.currentUser = null;
        this.router('login');
    }

    handleUpdateSubmit(promiseId) {
        const newStatus = document.getElementById('newStatus').value;
        const detail = document.getElementById('updateDetail').value;

        if (!detail) return alert('กรุณากรอกรายละเอียดความคืบหน้า');

        const success = this.model.addUpdate(promiseId, detail, newStatus);
        if (success) {
            alert('บันทึกข้อมูลเรียบร้อย');
            this.router('detail', promiseId);
        } else {
            alert('เกิดข้อผิดพลาด หรือคำสัญญานี้ถูกปิดจ็อบไปแล้ว');
        }
    }

    getStatusClass(status) {
        switch(status) {
            case 'ยังไม่เริ่ม': return 'status-not-started';
            case 'กำลังดำเนินการ': return 'status-in-progress';
            case 'เงียบหาย': return 'status-silent';
            case 'สำเร็จ': return 'status-done';
            default: return '';
        }
    }
}

// สร้าง Instance และผูกกับ window เพื่อให้ HTML เรียกใช้ได้
window.app = new Controller();