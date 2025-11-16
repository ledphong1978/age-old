// functionOldModule.js  (ES Module)
// © 2025 Ledphong 
// Corrected Version – 2025-11-16

export function functionOldModule(start, end) {

    // -------------------------
    // 1) แปลงวันที่ พ.ศ. → ค.ศ.
    // -------------------------
    const bd = start.split('/');
    const ed = end.split('/');

    const s = new Date(Number(bd[2]) - 543, Number(bd[1]) - 1, Number(bd[0]));
    const e = new Date(Number(ed[2]) - 543, Number(ed[1]) - 1, Number(ed[0]));

    // กรณีเกิด 1 ต.ค.
    if (s.getMonth() === 9 && s.getDate() === 1) {
        s.setDate(s.getDate() - 1);
    }

    // -------------------------
    // 2) คำนวณอายุ
    // -------------------------
    const isLeap = (year) =>
        (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0));

    let years = e.getFullYear() - s.getFullYear();

    if (s.getMonth() === 1 && s.getDate() === 29) {
        const febLastDay = isLeap(e.getFullYear()) ? 29 : 28;
        if (e.getMonth() < 1 || (e.getMonth() === 1 && e.getDate() < febLastDay)) {
            years--;
        }
    } else {
        if (
            e.getMonth() < s.getMonth() ||
            (e.getMonth() === s.getMonth() && e.getDate() < s.getDate())
        ) {
            years--;
        }
    }

    // -------------------------
    // 3) คำนวณเดือนเริ่มต้น startMon (1–12)
    // -------------------------
    let startMon;
    if (s.getDate() === 1) {
        startMon = s.getMonth() + 1;
    } else {
        startMon = s.getMonth() + 2;
        if (startMon > 12) startMon -= 12;
    }

    // -------------------------
    // 4) คำนวณเงินรายเดือน
    // -------------------------
    function myFunction(age, startMon) {

        // ค่าเริ่มต้นตามกฎหมาย
        const baseValues = { 59: 0, 69: 600, 79: 700, 89: 800 };

        let baseValue =
            baseValues[age] !== undefined
                ? baseValues[age]
                : age >= 60 && age <= 68
                ? 600
                : age >= 70 && age <= 78
                ? 700
                : age >= 80 && age <= 88
                ? 800
                : age >= 90
                ? 1000
                : 0;

        // เตรียม array เดือน ต.ค.–ก.ย.
        let arr = Array(12).fill(baseValue);

        // อายุที่เปลี่ยนฐานปีงบประมาณ
        if ([59, 69, 79, 89].includes(age) && startMon !== 10) {
            let newValue;
            switch (age) {
                case 59: newValue = 600; break;
                case 69: newValue = 700; break;
                case 79: newValue = 800; break;
                case 89: newValue = 1000; break;
            }

            // startMon (1–12) → index เดือนงบประมาณ (ต.ค.=1)
			let idx = (startMon + 2) % 12;// ต.ค.=index 0

            for (let i = idx; i < 12; i++) {
                arr[i] = newValue;
            }
        }

        return arr;
    }

    const moneyArr = myFunction(years, startMon);

    // -------------------------
    // 5) รวมยอด
    // -------------------------
    const total = moneyArr.reduce((sum, v) => sum + v, 0);

    // -------------------------
    // 6) คืนค่า
    // -------------------------
    return [
        years,      // อายุ
        startMon,   // เดือนเริ่ม
        ...moneyArr, // 12 เดือน (ต.ค.–ก.ย.)
        total       // ยอดรวม
    ];
}
