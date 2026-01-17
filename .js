// 1. วาง URL ที่ก๊อปปี้มาที่นี่
const DATABASE_URL = "ใส่_URL_ที่ได้จาก_Apps_Script_ที่นี่";

// 2. เปลี่ยนฟังก์ชันโหลดข้อมูล (ใส่ไว้ใน window.onload)
async function loadData() {
    try {
        const response = await fetch(DATABASE_URL);
        const remoteData = await response.json();
        if (remoteData) db = remoteData;
        render();
    } catch (e) { console.log("กำลังโหลดข้อมูล..."); }
}

// 3. เปลี่ยนฟังก์ชันบันทึกข้อมูล (Save) เป็นแบบส่งขึ้น Cloud
async function save() {
    render(); // แสดงผลที่หน้าจอก่อนเพื่อความเร็ว

    const types = ['news', 'ideas', 'reports', 'members'];
    for (let type of types) {
        await fetch(DATABASE_URL, {
            method: 'POST',
            body: JSON.stringify({ type: type, data: db[type] })
        });
    }
}

// ปรับปรุงตอนเริ่มเว็บ
window.onload = () => {
    loadData(); // โหลดจากออนไลน์
    setInterval(loadData, 30000); // อัปเดตข้อมูลอัตโนมัติทุก 30 วินาที
};