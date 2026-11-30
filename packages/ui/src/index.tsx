"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { Activity } from "lucide-react";

const MESSAGES = {
  idle: "ยังไม่ได้ตรวจสอบ",
  loading: "กำลังตรวจสอบ…",
  success: "พื้นที่ทำงานพร้อมใช้งาน",
  error: "ตรวจสอบไม่สำเร็จ กรุณาลองอีกครั้ง",
} as const;

export function WorkspaceStatus() {
  const health = useQuery({
    queryKey: ["workspace-health"],
    queryFn: async ({ signal }) => {
      const response = await fetch("/api/health", {
        cache: "no-store",
        signal,
      });
      if (!response.ok) {
        throw new Error("Health check failed");
      }
      const body: unknown = await response.json();
      if (
        typeof body !== "object" ||
        body === null ||
        !("status" in body) ||
        body.status !== "ok"
      ) {
        throw new Error("Unexpected health response");
      }
      return true;
    },
    enabled: false,
    retry: false,
  });

  const state = health.isFetching
    ? "loading"
    : health.isError
      ? "error"
      : health.isSuccess
        ? "success"
        : "idle";

  return (
    <main className="bma-preview">
      <section className="bma-preview__panel" aria-labelledby="bma-preview-title">
        <div className="bma-preview__brand">
          <picture>
            <source srcSet="/brand/icon-dark.png" media="(prefers-color-scheme: dark)" />
            <img
              className="bma-preview__icon"
              src="/brand/icon-light.png"
              alt=""
              width={48}
              height={48}
            />
          </picture>
          <h1 id="bma-preview-title" className="bma-preview__title">
            BMA-Ready
          </h1>
        </div>

        <p className="bma-preview__text">ตรวจสอบว่าหน้าเว็บ BMA-Ready เชื่อมต่อกับเซิร์ฟเวอร์บนเครื่องนี้ได้</p>

        <Button
          className="bma-preview__button"
          onPress={() => {
            void health.refetch();
          }}
          isDisabled={state === "loading"}
        >
          <Activity aria-hidden="true" focusable="false" size={18} />
          ตรวจสอบสถานะ
        </Button>

        <p className="bma-preview__status" data-state={state} role="status" aria-live="polite">
          {MESSAGES[state]}
        </p>
      </section>
    </main>
  );
}

export type { AssessmentIntakeProps } from "./assessment/AssessmentIntake";
export { AssessmentIntake } from "./assessment/AssessmentIntake";
export { AppShell } from "./layout/AppShell";
export type { WelcomeScreenProps } from "./welcome/WelcomeScreen";
export { WelcomeScreen } from "./welcome/WelcomeScreen";
