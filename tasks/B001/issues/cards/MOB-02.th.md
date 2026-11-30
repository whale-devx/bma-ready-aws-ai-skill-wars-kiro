[English](MOB-02.md)

**เป้าหมาย** ทีมตรึง contract และข้อมูลร่วมที่ทั้งสี่ Unit ใช้ร่วมกันได้หลังมีการรับรองที่ตรวจสอบได้

**ผู้รับผิดชอบ** ผู้ดูแล contract / MOB · [@whale-devx](https://github.com/whale-devx) · **เป้าหมาย** 10:25 น. วันที่ 30 พ.ย. 2569 (กรุงเทพฯ)\
**งานที่ต้องใช้ก่อน** MOB-01

**ข้อมูลตั้งต้น** `MOB-CHECKLIST.md`, `contracts/candidates/public-v2-rc1.md`, `.mbu-flow/plan.yaml`

## งาน

- [ ] พิจารณา public-v2-rc1 ตามบันทึกการค้น v1 และยืนยัน SHA-256 ที่ MOB รับรอง ก่อนคัดลอกไบต์เดิมไปที่ contracts/public.md พร้อมบันทึกผู้อนุมัติและปรับแผน
- [ ] ตรึง schemas, design tokens, Bun config และ doubles ที่อนุมัติแล้วของสี่ Unit พร้อมยืนยันขั้นตอน credential smoke และ log export ของ backend ในงาน

## เกณฑ์ปิด issue

- [ ] hash ของ contracts/public.md ตรงกับ hash ที่ได้รับรองและมีชื่อผู้อนุมัติบันทึกไว้
- [ ] ทั้งสี่ Unit ดึง schemas, tokens, config และ doubles ชุดเดียวกันไปใช้ได้
- [ ] ขั้นตอน smoke และ log export ถูกเขียนไว้และผู้รับผิดชอบยืนยันแล้ว

**หลักฐานเมื่อปิดงาน** commit ของ contracts/public.md พร้อม hash, บันทึกผู้อนุมัติ, แผนที่ปรับแล้ว และเอกสารขั้นตอน smoke/log export
