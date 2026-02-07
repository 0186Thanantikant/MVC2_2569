export class Model {
    constructor() {
        this.key = 'PoliticalTrackerDB';
        this.seedData = {
            politicians: [
                { id: 10000001, name: "นายใจดี มีตังค์", party: "พรรคพัฒนาไทย" },
                { id: 20000002, name: "นางสาวจริงใจ รักชาติ", party: "พรรคก้าวไกลไปข้างหน้า" },
                { id: 30000003, name: "นายสมชาย ขายเก่ง", party: "พรรคเศรษฐกิจดี" },
                { id: 40000004, name: "ดร.วิชาการ งานเดิน", party: "พรรคการศึกษาไทย" },
                { id: 50000005, name: "ลุงตู่ สู้สู้", party: "พรรครวมพลัง" }
            ],
            campaigns: [
                { id: 1, year: 2566, district: "กทม. เขต 1" },
                { id: 2, year: 2566, district: "เชียงใหม่ เขต 2" }
            ],
            promises: [
                { id: 1, politicianId: 10000001, detail: "ขึ้นค่าแรงขั้นต่ำ 600 บาท", date: "2023-05-01", status: "กำลังดำเนินการ" },
                { id: 2, politicianId: 10000001, detail: "รถไฟฟ้า 20 บาทตลอดสาย", date: "2023-05-02", status: "ยังไม่เริ่ม" },
                { id: 3, politicianId: 20000002, detail: "สมรสเท่าเทียม", date: "2023-04-20", status: "กำลังดำเนินการ" },
                { id: 4, politicianId: 20000002, detail: "ยกเลิกเกณฑ์ทหาร", date: "2023-04-25", status: "กำลังดำเนินการ" },
                { id: 5, politicianId: 30000003, detail: "แจกเงินดิจิทัล 10,000 บาท", date: "2023-06-01", status: "กำลังดำเนินการ" },
                { id: 6, politicianId: 30000003, detail: "ลดค่าไฟทันที", date: "2023-06-10", status: "เงียบหาย" },
                { id: 7, politicianId: 40000004, detail: "เรียนฟรีถึงปริญญาตรี", date: "2023-03-15", status: "ยังไม่เริ่ม" },
                { id: 8, politicianId: 40000004, detail: "ปฏิรูปหลักสูตรการศึกษา", date: "2023-03-20", status: "เงียบหาย" },
                { id: 9, politicianId: 50000005, detail: "ความสงบจบที่ลุง", date: "2023-01-01", status: "เงียบหาย" },
                { id: 10, politicianId: 50000005, detail: "คนละครึ่งเฟส 10", date: "2023-02-14", status: "ยังไม่เริ่ม" }
            ],
            promiseUpdates: [
                { promiseId: 1, date: "2023-08-01", detail: "มีการประชุมไตรภาคีแล้ว" },
                { promiseId: 3, date: "2023-12-01", detail: "ผ่านวาระที่ 1 สภาผู้แทนราษฎร" }
            ]
        };
        this.init();
    }

    init() {
        if (!localStorage.getItem(this.key)) {
            localStorage.setItem(this.key, JSON.stringify(this.seedData));
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem(this.key));
    }

    saveData(data) {
        localStorage.setItem(this.key, JSON.stringify(data));
    }

    getAllPromises() {
        const data = this.getData();
        return data.promises.map(p => {
            const politician = data.politicians.find(pol => pol.id === p.politicianId);
            return { ...p, politicianName: politician ? politician.name : 'Unknown', party: politician ? politician.party : '-' };
        }).sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    getPromiseById(id) {
        const data = this.getData();
        const promise = data.promises.find(p => p.id == id);
        if (!promise) return null;
        const politician = data.politicians.find(pol => pol.id === promise.politicianId);
        const updates = data.promiseUpdates.filter(u => u.promiseId == id).sort((a, b) => new Date(b.date) - new Date(a.date));
        return { ...promise, politicianName: politician.name, party: politician.party, updates };
    }

    getPoliticians() {
        return this.getData().politicians;
    }

    getPromisesByPolitician(polId) {
        const data = this.getData();
        return data.promises.filter(p => p.politicianId == polId);
    }

    addUpdate(promiseId, detail, newStatus) {
        const data = this.getData();
        const promiseIndex = data.promises.findIndex(p => p.id == promiseId);
        if (data.promises[promiseIndex].status === 'เงียบหาย') return false;
        
        data.promises[promiseIndex].status = newStatus;
        data.promiseUpdates.push({
            promiseId: parseInt(promiseId),
            date: new Date().toISOString().split('T')[0],
            detail: detail
        });
        this.saveData(data);
        return true;
    }
}