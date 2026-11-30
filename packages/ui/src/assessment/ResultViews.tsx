"use client";
import { Button } from "@heroui/react";
import {
  ArrowLeft,
  ExternalLink,
  FileSearch,
  ListChecks,
  PencilLine,
  Search,
  X,
} from "lucide-react";
import { type RefObject, useEffect, useRef } from "react";
import type { Declaration, Draft } from "./draft";
import {
  type ItemState,
  itemState,
  resultCopy as rc,
  safeHttpsUrl,
  serviceName,
  statusTag,
  thaiDate,
} from "./result-copy";
import type { AssessSuccess, ChecklistItem, Source } from "./types";

type HeadingRef = RefObject<HTMLHeadingElement | null>;

/** The state to display: an unsent local declaration wins over the last server state. */
export function displayedState(
  item: ChecklistItem,
  declarations: Draft["declarations"],
): ItemState {
  if (item.state === "unresolved") return "unresolved";
  return declarations[item.id] ?? item.state;
}

/**
 * Plain-language reasons the result is not "ready", derived only from the response:
 * questions, checklist item states and dataStatus. Nothing is inferred beyond those fields.
 */
export function explainGaps(
  result: AssessSuccess,
  declarations: Draft["declarations"] = {},
): string[] {
  if (result.status === "ready" || result.status === "unsupported" || !result.serviceId) return [];
  const count = (state: ItemState, requiredOnly: boolean) =>
    result.checklist.filter(
      (i) => (!requiredOnly || i.required) && displayedState(i, declarations) === state,
    ).length;
  const gaps: string[] = [];
  if (result.questions.length === 0) gaps.push(rc.gapNoQuestions);
  const unconfirmed = count("unconfirmed", true);
  if (unconfirmed > 0) gaps.push(rc.gapUnconfirmed(unconfirmed));
  const missing = count("missing", true);
  if (missing > 0) gaps.push(rc.gapMissing(missing));
  const unresolved = count("unresolved", false);
  if (unresolved > 0) gaps.push(rc.gapUnresolved(unresolved));
  if (result.dataStatus !== "verified") gaps.push(rc.gapReview);
  return gaps;
}

function GapList({ ids, gaps }: { ids: string; gaps: string[] }) {
  if (gaps.length === 0) return null;
  return (
    <section className="bma-gaps" aria-labelledby={`${ids}-gaps`}>
      <h2 id={`${ids}-gaps`} className="bma-h2">
        {rc.gapsTitle}
      </h2>
      <ul>
        {gaps.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    </section>
  );
}

function StatusTag({ result }: { result: AssessSuccess }) {
  const tag = statusTag[result.status];
  return (
    <p className="bma-tag-row">
      <span className="bma-tag">
        <span aria-hidden="true">{tag.symbol}</span> {tag.label}
      </span>
    </p>
  );
}

function CoverageNotice({ result }: { result: AssessSuccess }) {
  if (result.dataStatus === "verified") return null;
  return (
    <div className="bma-banner bma-banner--warn">
      <p>
        <strong>{result.dataStatus === "sample" ? rc.sample : rc.partial}</strong>
      </p>
      {result.notice && <p>{result.notice}</p>}
    </div>
  );
}

/** S05 · Assessment overview. */
export function OverviewStep(props: {
  ids: string;
  result: AssessSuccess;
  headingRef: HeadingRef;
  onChecklist: () => void;
  onHandoff: () => void;
  onEdit: () => void;
  onDescribe: () => void;
}) {
  const { result, ids } = props;
  const title = result.serviceId
    ? serviceName[result.serviceId]
    : result.status === "unsupported"
      ? rc.outOfScope
      : rc.routeUnknown;
  return (
    <section className="bma-col" aria-labelledby={`${ids}-overview`}>
      <div className="bma-two">
        <div className="bma-card">
          <h1
            id={`${ids}-overview`}
            ref={props.headingRef}
            tabIndex={-1}
            className="bma-h1 bma-h1--card"
          >
            {title}
          </h1>
          <StatusTag result={result} />
          <CoverageNotice result={result} />
          {result.dataStatus === "verified" && result.notice && <p>{result.notice}</p>}
          <GapList ids={ids} gaps={explainGaps(result)} />
          {result.status === "ready" && <p>{rc.notApproval}</p>}
          <div className="bma-row">
            {result.checklist.length > 0 ? (
              <Button className="bma-btn" onPress={props.onChecklist}>
                <ListChecks aria-hidden="true" focusable="false" size={18} />
                {rc.viewChecklist}
              </Button>
            ) : (
              <Button className="bma-btn" onPress={props.onHandoff}>
                {rc.viewHandoff}
              </Button>
            )}
          </div>
        </div>
        <aside className="bma-card" aria-labelledby={`${ids}-next`}>
          <h2 id={`${ids}-next`} className="bma-h2">
            {rc.nextSteps}
          </h2>
          <button type="button" className="bma-link" onClick={props.onHandoff}>
            {rc.viewHandoff}
          </button>
          <button type="button" className="bma-link" onClick={props.onEdit}>
            <PencilLine aria-hidden="true" focusable="false" size={16} />
            แก้ไขข้อมูลร้าน
          </button>
          <button type="button" className="bma-link" onClick={props.onDescribe}>
            แก้ข้อความที่เล่า
          </button>
        </aside>
      </div>
    </section>
  );
}

/** S06 · Preparation checklist and declarations. */
export function ChecklistStep(props: {
  ids: string;
  result: AssessSuccess;
  declarations: Draft["declarations"];
  unsent: number;
  headingRef: HeadingRef;
  onDeclare: (itemId: string, value: Declaration | undefined) => void;
  onOpenSource: (sourceId: string, opener: HTMLElement) => void;
  onRecheck: () => void;
  onBack: () => void;
  onHandoff: () => void;
}) {
  const { result, ids } = props;
  return (
    <section className="bma-col" aria-labelledby={`${ids}-checklist`}>
      <button type="button" className="bma-link" onClick={props.onBack}>
        <ArrowLeft aria-hidden="true" focusable="false" size={16} />
        {rc.backToOverview}
      </button>
      <h1 id={`${ids}-checklist`} ref={props.headingRef} tabIndex={-1} className="bma-h1">
        {rc.checklistTitle}
      </h1>
      <CoverageNotice result={result} />
      {result.checklist.length === 0 ? (
        <p className="bma-banner bma-banner--info">{rc.checklistEmpty}</p>
      ) : (
        <ul className="bma-card bma-checklist">
          {result.checklist.map((item) => (
            <ChecklistRow
              key={item.id}
              ids={ids}
              item={item}
              state={displayedState(item, props.declarations)}
              onDeclare={props.onDeclare}
              onOpenSource={props.onOpenSource}
            />
          ))}
        </ul>
      )}
      <div aria-live="polite" className="bma-hint">
        {props.unsent > 0 ? rc.unsentDeclarations(props.unsent) : ""}
      </div>
      {allRequiredDeclared(result, props.declarations) && result.dataStatus !== "verified" && (
        <p className="bma-banner bma-banner--info">{rc.allDeclaredButUnreviewed}</p>
      )}
      <div className="bma-row">
        <Button className="bma-btn" onPress={props.onRecheck}>
          <Search aria-hidden="true" focusable="false" size={18} />
          {rc.recheckAfterEdit}
        </Button>
        <button type="button" className="bma-link" onClick={props.onHandoff}>
          {rc.viewHandoff}
        </button>
      </div>
    </section>
  );
}

function ChecklistRow(props: {
  ids: string;
  item: ChecklistItem;
  state: ItemState;
  onDeclare: (itemId: string, value: Declaration | undefined) => void;
  onOpenSource: (sourceId: string, opener: HTMLElement) => void;
}) {
  const { item, state } = props;
  const name = `${props.ids}-decl-${item.id}`;
  const options: { value: Declaration | undefined; state: ItemState }[] = [
    { value: "declared", state: "declared" },
    { value: "missing", state: "missing" },
    { value: undefined, state: "unconfirmed" },
  ];
  return (
    <li className="bma-item" data-item-id={item.id}>
      <div>
        <p className="bma-item__label">{item.label}</p>
        <p className="bma-hint">{item.reason}</p>
        <span className={`bma-tag ${item.required ? "bma-tag--req" : ""}`}>
          {item.required ? rc.required : rc.optional}
        </span>
        <p className="bma-hint bma-item__sources">
          {rc.source}:{" "}
          {item.sourceIds.map((sourceId) => (
            <button
              key={sourceId}
              type="button"
              className="bma-link"
              aria-label={`${rc.checkSource}: ${item.label}`}
              onClick={(e) => props.onOpenSource(sourceId, e.currentTarget)}
            >
              <FileSearch aria-hidden="true" focusable="false" size={16} />
              {rc.checkSource}
            </button>
          ))}
        </p>
      </div>
      <div>
        {state === "unresolved" ? (
          <>
            <p className="bma-label">{rc.yourDeclaration}</p>
            <p className="bma-banner bma-banner--warn">
              <span aria-hidden="true">{itemState.unresolved.symbol}</span>{" "}
              {itemState.unresolved.label}
              <br />
              <span className="bma-hint">{rc.unresolvedHint}</span>
            </p>
          </>
        ) : (
          <fieldset className="bma-choice bma-decl">
            <legend className="bma-label">
              {rc.yourDeclaration}
              <span className="bma-visually-hidden"> สำหรับ {item.label}</span>
            </legend>
            {options.map((o) => (
              <label key={o.state} className="bma-option">
                <input
                  type="radio"
                  name={name}
                  checked={state === o.state}
                  onChange={() => props.onDeclare(item.id, o.value)}
                />
                <span>
                  <span aria-hidden="true">{itemState[o.state].symbol}</span>{" "}
                  {itemState[o.state].label}
                </span>
              </label>
            ))}
          </fieldset>
        )}
      </div>
    </li>
  );
}

/** S07 · Source detail as a modal dialog. Esc and the close button restore focus to the opener. */
export function SourceDialog(props: {
  source: Source | null;
  sourceId: string | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = props.sourceId !== null;
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  const { source } = props;
  const href = source ? safeHttpsUrl(source.url) : null;
  return (
    <dialog
      ref={ref}
      className="bma-dialog"
      aria-labelledby="bma-source-title"
      onClose={props.onClose}
      onCancel={props.onClose}
    >
      <div className="bma-dialog__head">
        <h2 id="bma-source-title" className="bma-h2">
          {rc.sourceTitle}
        </h2>
        <Button className="bma-btn bma-btn--secondary" onPress={props.onClose}>
          <X aria-hidden="true" focusable="false" size={18} />
          {rc.close}
        </Button>
      </div>
      {open && !source && <p className="bma-banner bma-banner--warn">{rc.sourceMissing}</p>}
      {source && (
        <>
          <dl className="bma-dl">
            <dt>{rc.docTitle}</dt>
            <dd>{source.title}</dd>
            <dt>{rc.locator}</dt>
            <dd>{source.locator}</dd>
            <dt>{rc.checkedOn}</dt>
            <dd>{thaiDate(source.checkedOn)}</dd>
            <dt>{rc.effectiveDate}</dt>
            <dd>{source.effectiveDate ? thaiDate(source.effectiveDate) : rc.unknownDate}</dd>
          </dl>
          {href ? (
            <a className="bma-btn" href={href} target="_blank" rel="noopener noreferrer">
              {rc.openGuide}
              <ExternalLink aria-hidden="true" focusable="false" size={18} />
            </a>
          ) : (
            <p className="bma-banner bma-banner--warn">{rc.noSafeLink}</p>
          )}
        </>
      )}
    </dialog>
  );
}

/** S10 · Official handoff. Shows only destinations that came with the reviewed result. */
export function HandoffStep(props: {
  ids: string;
  result: AssessSuccess;
  headingRef: HeadingRef;
  onBack: () => void;
}) {
  const { result, ids } = props;
  const guides = uniqueByUrl(result.sources).filter((s) => safeHttpsUrl(s.url));
  return (
    <section className="bma-col bma-col--wide" aria-labelledby={`${ids}-handoff`}>
      <button type="button" className="bma-link" onClick={props.onBack}>
        <ArrowLeft aria-hidden="true" focusable="false" size={16} />
        {rc.backToResult}
      </button>
      <h1 id={`${ids}-handoff`} ref={props.headingRef} tabIndex={-1} className="bma-h1">
        {rc.handoffTitle}
      </h1>
      <p className="bma-banner bma-banner--info">{rc.handoffNotice}</p>
      {result.notice && <p>{result.notice}</p>}
      {guides.length === 0 ? (
        <p className="bma-banner bma-banner--warn">{rc.noChannels}</p>
      ) : (
        <ul className="bma-cards">
          {guides.map((s) => (
            <li key={s.url} className="bma-card">
              <h2 className="bma-h2">{rc.guideCard}</h2>
              <dl className="bma-dl">
                <dt>{rc.docTitle}</dt>
                <dd>{s.title}</dd>
                <dt>{rc.checkedOn}</dt>
                <dd>{thaiDate(s.checkedOn)}</dd>
              </dl>
              <a
                className="bma-link"
                href={safeHttpsUrl(s.url) ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                {rc.openNamed(s.title)}
                <ExternalLink aria-hidden="true" focusable="false" size={16} />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function uniqueByUrl(sources: readonly Source[]): Source[] {
  const seen = new Set<string>();
  return sources.filter((s) => {
    if (seen.has(s.url)) return false;
    seen.add(s.url);
    return true;
  });
}

function allRequiredDeclared(result: AssessSuccess, declarations: Draft["declarations"]): boolean {
  const declarable = result.checklist.filter((i) => i.required && i.state !== "unresolved");
  return (
    declarable.length > 0 && declarable.every((i) => displayedState(i, declarations) === "declared")
  );
}
