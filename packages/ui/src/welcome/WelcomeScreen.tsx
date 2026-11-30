import { ArrowRight } from "lucide-react";
import { AppShell } from "../layout/AppShell";

export const welcomeCopy = {
  title: "จะเปิดร้านในกรุงเทพฯ ต้องเตรียมอะไรบ้าง?",
  scopeLead: "โครงการนำร่องนี้ช่วยเตรียมเอกสารสำหรับ",
  scopeStrong: "ร้านอาหารหรือคาเฟ่ที่จะเปิดใหม่ มีหน้าร้านถาวรในเขตราชเทวี พื้นที่ไม่เกิน 300 ตร.ม.",
  scopeTail: " สำหรับบุคคลธรรมดาสัญชาติไทยที่ไปยื่นด้วยตนเอง",
  start: "เริ่มตรวจความพร้อม",
  browse: "ดูบริการและคู่มือทางการ",
  privacy: "ไม่ต้องกรอกเลขบัตรประชาชนหรือแนบเอกสาร",
} as const;

export interface WelcomeScreenProps {
  /** S02 describe step. */
  startHref: string;
  /** S19 service catalogue. Hidden until that screen exists. */
  browseHref?: string;
}

/** Open Design S01. Explains who the pilot serves; starting never preselects any fact. */
export function WelcomeScreen({ startHref, browseHref }: WelcomeScreenProps) {
  return (
    <AppShell>
      <section className="bma-col bma-welcome" aria-labelledby="bma-welcome-title">
        <h1 id="bma-welcome-title" className="bma-h1 bma-h1--hero">
          {welcomeCopy.title}
        </h1>
        <p className="bma-lead">
          {welcomeCopy.scopeLead}
          <strong>{welcomeCopy.scopeStrong}</strong>
          {welcomeCopy.scopeTail}
        </p>
        <div className="bma-welcome__actions">
          <a href={startHref} className="bma-btn bma-btn--large">
            {welcomeCopy.start}
            <ArrowRight aria-hidden="true" focusable="false" size={20} />
          </a>
          {browseHref && (
            <a href={browseHref} className="bma-link">
              {welcomeCopy.browse}
            </a>
          )}
        </div>
        <p className="bma-welcome__privacy">{welcomeCopy.privacy}</p>
      </section>
    </AppShell>
  );
}
