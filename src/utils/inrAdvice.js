import { roundToHalf } from './constants';

// INR Dosing Guidelines - เป้าหมาย 2.0-3.0
// Ranges are checked from high to low: each one runs until the next range starts,
// so a value between the printed limits (e.g. 3.05) stays in the lower range.
export function getINRAdvice(inr, twd) {
    if (!inr || inr <= 0) return null;

    if (inr >= 9) {
        return {
            level: 'critical',
            bgColor: 'bg-red-50',
            borderColor: 'border-red-400',
            textColor: 'text-red-800',
            title: '🔴 INR สูงมาก (≥ 9)',
            summary: 'หยุดยา + ให้ Vitamin K1 5-10 mg ทางปาก',
            adjustment: 'หยุดยา',
            percentChange: null,
            newTwd: 0
        };
    }

    if (inr >= 5.0) {
        const newDose = twd ? roundToHalf(twd * 0.8) : null;
        return {
            level: 'high',
            bgColor: 'bg-red-50',
            borderColor: 'border-red-400',
            textColor: 'text-red-800',
            title: '🔴 INR สูงมาก (5.0-8.9)',
            summary: 'หยุดยา 1-2 มื้อ แล้วลดขนาดยา 20%',
            adjustment: 'ลด 20%',
            percentChange: -20,
            newTwd: newDose
        };
    }

    if (inr >= 4.0) {
        const newDose = twd ? roundToHalf(twd * 0.9) : null;
        return {
            level: 'high',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-400',
            textColor: 'text-orange-800',
            title: '🟠 INR สูง (4.0-4.9)',
            summary: 'หยุดยา 1 มื้อ แล้วลดขนาดยา 10%',
            adjustment: 'ลด 10%',
            percentChange: -10,
            newTwd: newDose
        };
    }

    if (inr >= 3.1) {
        const newDose = twd ? roundToHalf(twd * 0.925) : null;
        return {
            level: 'medium',
            bgColor: 'bg-yellow-50',
            borderColor: 'border-yellow-400',
            textColor: 'text-yellow-800',
            title: '🟡 INR สูงกว่าเป้าหมาย (3.1-3.9)',
            summary: 'ลดขนาดยา 5-10%',
            adjustment: 'ลด 5-10%',
            percentChange: -7.5,
            newTwd: newDose
        };
    }

    if (inr >= 2.0) {
        return {
            level: 'optimal',
            bgColor: 'bg-green-50',
            borderColor: 'border-green-400',
            textColor: 'text-green-800',
            title: '✅ INR อยู่ในเป้าหมาย (2.0-3.0)',
            summary: 'ไม่ต้องปรับขนาดยา',
            adjustment: 'คงเดิม',
            percentChange: 0,
            newTwd: twd
        };
    }

    if (inr >= 1.5) {
        const newDose = twd ? roundToHalf(twd * 1.075) : null;
        return {
            level: 'low',
            bgColor: 'bg-yellow-50',
            borderColor: 'border-yellow-400',
            textColor: 'text-yellow-800',
            title: '🟡 INR ต่ำกว่าเป้าหมาย (1.5-1.9)',
            summary: 'เพิ่มขนาดยา 5-10%',
            adjustment: 'เพิ่ม 5-10%',
            percentChange: 7.5,
            newTwd: newDose
        };
    }

    if (inr < 1.5) {
        const newDose = twd ? roundToHalf(twd * 1.15) : null;
        return {
            level: 'veryLow',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-400',
            textColor: 'text-orange-800',
            title: '🟠 INR ต่ำมาก (< 1.5)',
            summary: 'เพิ่มขนาดยา 10-20%',
            adjustment: 'เพิ่ม 10-20%',
            percentChange: 15,
            newTwd: newDose
        };
    }

    return null;
}
