"use client";
import { Button } from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, PencilLine, RotateCcw, Search } from "lucide-react";
import {
  type FormEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { AppShell } from "../layout/AppShell";
import { type AssessOutcome, postAssessment } from "./client";
import { choiceLegend, choiceOptions, copy, optionLabel } from "./copy";
import {
  type ChoiceKey,
  countCodePoints,
  type Draft,
  type DraftErrors,
  emptyDraft,
  prepareRequest,
  pruneDeclarations,
} from "./draft";
import { clearStalePicks, createLatestGate } from "./latest";
import {
  ChecklistStep,
  displayedState,
  HandoffStep,
  OverviewStep,
  SourceDialog,
} from "./ResultViews";
import type { AnswerKey, AssessRequest, AssessSuccess, FetchLike } from "./types";

export interface AssessmentIntakeProps {
  /** Injected for tests. Defaults to the browser fetch. */
  fetch?: FetchLike;
  initialDraft?: Draft;
  /** Where "กลับ" on the first step goes (S01). Hidden when absent. */
  backHref?: string;
}

/** Design screens: S02 describe, S04 evaluating, S03 clarify, S05 overview, S06 checklist,
 * S10 handoff, S08 edit, S11 error. S07 source detail is a dialog over S06. */
type Step =
  | "describe"
  | "evaluating"
  | "clarify"
  | "overview"
  | "checklist"
  | "handoff"
  | "edit"
  | "error";
type Failure = Exclude<AssessOutcome, { kind: "success" }>;

const browserFetch: FetchLike = (input, init) => globalThis.fetch(input, init);

export function AssessmentIntake({
  fetch = browserFetch,
  initialDraft = emptyDraft,
  backHref,
}: AssessmentIntakeProps) {
  const ids = useId();
  const [step, setStep] = useState<Step>("describe");
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [errors, setErrors] = useState<DraftErrors>({});
  const [result, setResult] = useState<AssessSuccess | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [returnTo, setReturnTo] = useState<Step>("describe");
  const [editSnapshot, setEditSnapshot] = useState<Draft | null>(null);
  const [sourceId, setSourceId] = useState<string | null>(null);
  const sourceOpener = useRef<HTMLElement | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const situationRef = useRef<HTMLTextAreaElement>(null);
  const areaRef = useRef<HTMLInputElement>(null);
  const navigated = useRef(false);
  // Only the latest request may change the screen. Older replies are dropped.
  const gate = useRef(createLatestGate()).current;
  const inFlight = useRef<AbortController | null>(null);

  const assess = useMutation({
    mutationFn: (v: { request: AssessRequest; signal: AbortSignal }) =>
      postAssessment(fetch, v.request, v.signal),
    retry: false,
  });

  // Move focus to the heading of each new step, but not on first load.
  // biome-ignore lint/correctness/useExhaustiveDependencies: focus must follow every step change
  useEffect(() => {
    if (!navigated.current) return;
    headingRef.current?.focus();
  }, [step]);

  const go = (next: Step) => {
    navigated.current = true;
    setStep(next);
  };

  const send = (request: AssessRequest, from: Step) => {
    if (step === "evaluating") return; // ignore duplicate submits
    inFlight.current?.abort();
    const controller = new AbortController();
    inFlight.current = controller;
    const token = gate.begin();
    setReturnTo(from);
    go("evaluating");
    assess.mutate(
      { request, signal: controller.signal },
      {
        onSuccess: (outcome) => {
          if (!gate.isLatest(token)) return;
          if (outcome.kind === "success") {
            const body = outcome.body;
            // A route change or a new checklist drops declarations that no longer apply.
            setDraft((d) =>
              body.serviceId !== result?.serviceId || body.checklist.length > 0
                ? {
                    ...d,
                    declarations: pruneDeclarations(
                      d.declarations,
                      body.checklist.map((i) => i.id),
                    ),
                  }
                : d,
            );
            setResult(body);
            setFailure(null);
            go(body.questions.length > 0 ? "clarify" : "overview");
          } else {
            setFailure(outcome);
            go("error");
          }
        },
        onError: () => {
          if (!gate.isLatest(token)) return; // aborted or replaced
          setFailure({ kind: "network" });
          go("error");
        },
      },
    );
  };

  /** Validates locally; sends only when every check passes. */
  const submitFrom = (from: Step, source: Draft = draft) => {
    const prepared = prepareRequest(source);
    if (!prepared.ok) {
      setErrors(prepared.errors);
      if (prepared.errors.situation) {
        if (from === "describe" || from === "error") situationRef.current?.focus();
        else {
          go("describe");
        }
      } else if (prepared.errors.area) areaRef.current?.focus();
      return;
    }
    setErrors({});
    send(prepared.request, from);
  };

  const cancelEvaluation = () => {
    inFlight.current?.abort();
    gate.invalidate(); // any late reply is now stale
    go(returnTo === "evaluating" ? "describe" : returnTo);
  };

  const openEdit = () => {
    setEditSnapshot(draft);
    setReturnTo(step);
    go("edit");
  };

  const cancelEdit = () => {
    if (editSnapshot) setDraft(editSnapshot);
    setErrors({});
    go(returnTo);
  };

  const setChoice = (key: ChoiceKey, value: string | undefined) =>
    setDraft((d) => clearStalePicks({ ...d, choices: { ...d.choices, [key]: value } }));
  const setArea = (area: Draft["area"]) => setDraft((d) => clearStalePicks({ ...d, area }));
  const setSituation = (situation: string) => setDraft((d) => clearStalePicks({ ...d, situation }));

  const onSubmit = (from: Step) => (event: FormEvent) => {
    event.preventDefault();
    submitFrom(from);
  };

  return (
    <AppShell homeHref={backHref}>
      {step === "describe" && (
        <DescribeStep
          ids={ids}
          draft={draft}
          errors={errors}
          backHref={backHref}
          headingRef={headingRef}
          situationRef={situationRef}
          onChange={setSituation}
          onUseExample={() => {
            setDraft((d) => ({
              ...d,
              situation: copy.exampleText,
              declarations: { ...copy.exampleDeclarations },
            }));
            situationRef.current?.focus();
          }}
          onSubmit={onSubmit("describe")}
        />
      )}

      {step === "evaluating" && (
        <section className="bma-col bma-col--narrow" aria-labelledby={`${ids}-eval`}>
          <div className="bma-card">
            <div role="status" aria-live="polite" className="bma-eval">
              <h1 id={`${ids}-eval`} ref={headingRef} tabIndex={-1} className="bma-h1 bma-h1--card">
                {copy.evaluating}
              </h1>
              <div className="bma-progress" aria-hidden="true" />
              <p className="bma-hint">{copy.pleaseWait}</p>
            </div>
            <details className="bma-details">
              <summary>{copy.yourInput}</summary>
              <p className="bma-hint">{draft.situation.trim()}</p>
            </details>
            <Button className="bma-btn bma-btn--secondary" onPress={cancelEvaluation}>
              <ArrowLeft aria-hidden="true" focusable="false" size={18} />
              {copy.backToEdit}
            </Button>
          </div>
        </section>
      )}

      {step === "clarify" && result && (
        <section className="bma-col bma-col--narrow" aria-labelledby={`${ids}-clarify`}>
          <form className="bma-card" onSubmit={onSubmit("clarify")} noValidate>
            <h1
              id={`${ids}-clarify`}
              ref={headingRef}
              tabIndex={-1}
              className="bma-h1 bma-h1--card"
            >
              {copy.clarifyTitle}
            </h1>
            {result.questions.map((q) => (
              <QuestionField
                key={q.key}
                ids={ids}
                questionKey={q.key}
                text={q.text}
                draft={draft}
                errors={errors}
                areaRef={areaRef}
                onChoice={setChoice}
                onArea={setArea}
              />
            ))}
            <details className="bma-details">
              <summary>{copy.showDescription}</summary>
              <p className="bma-hint">{draft.situation.trim()}</p>
            </details>
            <div className="bma-row">
              <Button type="submit" className="bma-btn">
                <Search aria-hidden="true" focusable="false" size={18} />
                {copy.recheck}
              </Button>
              <button type="button" className="bma-link" onClick={() => go("describe")}>
                {copy.editDescription}
              </button>
            </div>
          </form>
        </section>
      )}

      {step === "overview" && result && (
        <OverviewStep
          ids={ids}
          result={result}
          headingRef={headingRef}
          onChecklist={() => go("checklist")}
          onHandoff={() => go("handoff")}
          onEdit={openEdit}
          onDescribe={() => go("describe")}
        />
      )}

      {step === "checklist" && result && (
        <ChecklistStep
          ids={ids}
          result={result}
          declarations={draft.declarations}
          unsent={
            result.checklist.filter((i) => displayedState(i, draft.declarations) !== i.state).length
          }
          headingRef={headingRef}
          onDeclare={(itemId, value) =>
            setDraft((d) => {
              const declarations = { ...d.declarations };
              if (value) declarations[itemId] = value;
              else delete declarations[itemId];
              return { ...d, declarations };
            })
          }
          onOpenSource={(id, opener) => {
            sourceOpener.current = opener;
            setSourceId(id);
          }}
          onRecheck={() => submitFrom("checklist")}
          onBack={() => go("overview")}
          onHandoff={() => go("handoff")}
        />
      )}

      {step === "handoff" && result && (
        <HandoffStep
          ids={ids}
          result={result}
          headingRef={headingRef}
          onBack={() => go("overview")}
        />
      )}

      {step === "edit" && (
        <EditStep
          ids={ids}
          draft={draft}
          snapshot={editSnapshot ?? draft}
          errors={errors}
          headingRef={headingRef}
          areaRef={areaRef}
          onChoice={setChoice}
          onArea={setArea}
          onSubmit={onSubmit("edit")}
          onCancel={cancelEdit}
        />
      )}

      {step === "error" && failure && (
        <ErrorStep
          ids={ids}
          failure={failure}
          draft={draft}
          errors={errors}
          headingRef={headingRef}
          situationRef={situationRef}
          onChange={setSituation}
          onRetry={() => {
            // Keep the typed values, drop picks made for the failed attempt, send once.
            const kept = clearStalePicks(draft);
            setDraft(kept);
            submitFrom("error", kept);
          }}
          onFix={() => go("describe")}
        />
      )}
      <SourceDialog
        sourceId={sourceId}
        source={result?.sources.find((src) => src.id === sourceId) ?? null}
        onClose={() => {
          setSourceId(null);
          sourceOpener.current?.focus();
        }}
      />
    </AppShell>
  );
}

function DescribeStep(props: {
  ids: string;
  draft: Draft;
  errors: DraftErrors;
  backHref?: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  situationRef: RefObject<HTMLTextAreaElement | null>;
  onChange: (value: string) => void;
  onUseExample: () => void;
  onSubmit: (e: FormEvent) => void;
}) {
  const { ids, draft, errors } = props;
  const length = countCodePoints(draft.situation.trim());
  const errorId = `${ids}-situation-error`;
  return (
    <form className="bma-col" onSubmit={props.onSubmit} noValidate aria-labelledby={`${ids}-title`}>
      {props.backHref && (
        <a className="bma-link" href={props.backHref}>
          <ArrowLeft aria-hidden="true" focusable="false" size={16} />
          {copy.back}
        </a>
      )}
      <h1 id={`${ids}-title`} ref={props.headingRef} tabIndex={-1} className="bma-h1">
        {copy.title}
      </h1>
      <div className="bma-two">
        <div className="bma-field">
          <label htmlFor={`${ids}-situation`} className="bma-label">
            {copy.situationLabel}
          </label>
          <textarea
            ref={props.situationRef}
            id={`${ids}-situation`}
            className="bma-control bma-control--multiline"
            value={draft.situation}
            onChange={(e) => props.onChange(e.target.value)}
            aria-invalid={errors.situation ? true : undefined}
            aria-describedby={`${ids}-privacy ${ids}-count${errors.situation ? ` ${errorId}` : ""}`}
            rows={6}
          />
          {errors.situation && (
            <p id={errorId} className="bma-error">
              {errors.situation === "empty" ? copy.situationEmpty : copy.situationTooLong(length)}
            </p>
          )}
          <p id={`${ids}-privacy`} className="bma-hint">
            {copy.privacyHint}
          </p>
          <p id={`${ids}-count`} className="bma-hint">
            {copy.counter(length)}
          </p>
        </div>
        <aside className="bma-card" aria-labelledby={`${ids}-example`}>
          <h2 id={`${ids}-example`} className="bma-h2">
            {copy.exampleTitle}
          </h2>
          <p className="bma-hint">{copy.exampleHint}</p>
          <Button className="bma-btn bma-btn--secondary" onPress={props.onUseExample}>
            {copy.useExample}
          </Button>
        </aside>
      </div>
      <div className="bma-row">
        <Button type="submit" className="bma-btn">
          <Search aria-hidden="true" focusable="false" size={18} />
          {copy.submit}
        </Button>
      </div>
    </form>
  );
}

function QuestionField(props: {
  ids: string;
  questionKey: AnswerKey;
  text: string;
  draft: Draft;
  errors: DraftErrors;
  areaRef: RefObject<HTMLInputElement | null>;
  onChoice: (key: ChoiceKey, value: string | undefined) => void;
  onArea: (area: Draft["area"]) => void;
}) {
  const { questionKey: key } = props;
  if (key === "area_sqm") {
    return (
      <AreaField
        id={`${props.ids}-q-area`}
        question={props.text}
        area={props.draft.area}
        error={props.errors.area}
        inputRef={props.areaRef}
        onChange={props.onArea}
      />
    );
  }
  return (
    <ChoiceField
      name={`${props.ids}-q-${key}`}
      legend={props.text || choiceLegend[key]}
      choiceKey={key}
      value={props.draft.choices[key]}
      onChange={(v) => props.onChoice(key, v)}
    />
  );
}

function ChoiceField(props: {
  name: string;
  legend: string;
  choiceKey: ChoiceKey;
  value: string | undefined;
  onChange: (value: string | undefined) => void;
  allowUnset?: boolean;
}) {
  const options = [...choiceOptions[props.choiceKey], { value: "unknown", label: copy.unknown }];
  return (
    <fieldset className="bma-choice">
      <legend className="bma-label">{props.legend}</legend>
      {props.allowUnset && (
        <label className="bma-option">
          <input
            type="radio"
            name={props.name}
            checked={props.value === undefined}
            onChange={() => props.onChange(undefined)}
          />
          <span>{copy.notAnswered}</span>
        </label>
      )}
      {options.map((option) => (
        <label key={option.value} className="bma-option">
          <input
            type="radio"
            name={props.name}
            value={option.value}
            checked={props.value === option.value}
            onChange={() => props.onChange(option.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

function AreaField(props: {
  id: string;
  question?: string;
  area: Draft["area"];
  error: DraftErrors["area"];
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (area: Draft["area"]) => void;
}) {
  const { area } = props;
  const errorId = `${props.id}-error`;
  const describedBy = [
    props.question ? `${props.id}-question` : null,
    `${props.id}-unit`,
    `${props.id}-hint`,
    props.error ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="bma-field">
      {props.question && (
        <p id={`${props.id}-question`} className="bma-question">
          {props.question}
        </p>
      )}
      <label htmlFor={props.id} className="bma-label">
        {copy.areaLabel}
      </label>
      <div className="bma-area">
        <input
          ref={props.inputRef}
          id={props.id}
          className="bma-control bma-area__input"
          inputMode="decimal"
          autoComplete="off"
          placeholder={copy.areaPlaceholder}
          value={area.text}
          disabled={area.unknown}
          onChange={(e) => props.onChange({ ...area, text: e.target.value })}
          aria-invalid={props.error ? true : undefined}
          aria-describedby={describedBy}
        />
        <span id={`${props.id}-unit`} className="bma-area__unit">
          {copy.areaUnit}
        </span>
      </div>
      {props.error && (
        <p id={errorId} className="bma-error">
          {props.error === "format" ? copy.areaFormat : copy.areaNotPositive}
        </p>
      )}
      <label className="bma-option">
        <input
          type="checkbox"
          checked={area.unknown}
          onChange={(e) => props.onChange({ ...area, unknown: e.target.checked })}
        />
        <span>{copy.unknown}</span>
      </label>
      <p id={`${props.id}-hint`} className="bma-hint">
        {copy.areaHint}
      </p>
    </div>
  );
}

function areaSummary(area: Draft["area"]): string {
  if (area.unknown) return copy.unknown;
  return area.text.trim() ? `${area.text.trim()} ${copy.areaUnit}` : copy.notAnswered;
}

function EditStep(props: {
  ids: string;
  draft: Draft;
  snapshot: Draft;
  errors: DraftErrors;
  headingRef: RefObject<HTMLHeadingElement | null>;
  areaRef: RefObject<HTMLInputElement | null>;
  onChoice: (key: ChoiceKey, value: string | undefined) => void;
  onArea: (area: Draft["area"]) => void;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
}) {
  const { ids, draft, snapshot } = props;
  const changes: { label: string; value: string }[] = [];
  if (areaSummary(draft.area) !== areaSummary(snapshot.area)) {
    changes.push({ label: copy.areaLabel, value: areaSummary(draft.area) });
  }
  if (draft.choices.district !== snapshot.choices.district) {
    changes.push({ label: "เขต", value: optionLabel("district", draft.choices.district) });
  }
  return (
    <form className="bma-col" onSubmit={props.onSubmit} noValidate aria-labelledby={`${ids}-edit`}>
      <h1 id={`${ids}-edit`} ref={props.headingRef} tabIndex={-1} className="bma-h1">
        {copy.editTitle}
      </h1>
      <p className="bma-banner bma-banner--warn">{copy.editNotice}</p>
      <div className="bma-two">
        <div className="bma-card">
          <AreaField
            id={`${ids}-e-area`}
            area={draft.area}
            error={props.errors.area}
            inputRef={props.areaRef}
            onChange={props.onArea}
          />
          <ChoiceField
            name={`${ids}-e-district`}
            legend={choiceLegend.district}
            choiceKey="district"
            value={draft.choices.district}
            onChange={(v) => props.onChoice("district", v)}
            allowUnset
          />
        </div>
        <aside className="bma-card" aria-labelledby={`${ids}-unsent`}>
          <h2 id={`${ids}-unsent`} className="bma-h2">
            {copy.unsentTitle}
          </h2>
          <p className="bma-hint">{copy.unsentHint}</p>
          {changes.length === 0 ? (
            <p>{copy.unsentNone}</p>
          ) : (
            <dl className="bma-dl">
              {changes.map((c) => (
                <div key={c.label}>
                  <dt>{c.label}</dt>
                  <dd>{c.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </aside>
      </div>
      <div className="bma-row">
        <Button type="submit" className="bma-btn">
          <Search aria-hidden="true" focusable="false" size={18} />
          {copy.reassess}
        </Button>
        <Button className="bma-btn bma-btn--secondary" onPress={props.onCancel}>
          {copy.cancel}
        </Button>
      </div>
    </form>
  );
}

function ErrorStep(props: {
  ids: string;
  failure: Failure;
  draft: Draft;
  errors: DraftErrors;
  headingRef: RefObject<HTMLHeadingElement | null>;
  situationRef: RefObject<HTMLTextAreaElement | null>;
  onChange: (value: string) => void;
  onRetry: () => void;
  onFix: () => void;
}) {
  const { failure, ids } = props;
  let title: string;
  let message: ReactNode;
  let retryable: boolean;
  if (failure.kind === "error") {
    title = failure.body.error.message; // trusted Thai message from the server
    message = copy.inputKept;
    retryable = failure.body.error.retryable;
  } else if (failure.kind === "network") {
    title = copy.networkTitle;
    message = copy.networkMessage;
    retryable = true;
  } else {
    title = copy.unexpectedTitle;
    message = copy.unexpectedMessage;
    retryable = true;
  }
  const length = countCodePoints(props.draft.situation.trim());
  const errorId = `${ids}-err-situation-error`;
  return (
    <section className="bma-col" aria-labelledby={`${ids}-error`}>
      <div
        className={`bma-banner ${retryable ? "bma-banner--warn" : "bma-banner--bad"}`}
        role="alert"
      >
        <h1
          id={`${ids}-error`}
          ref={props.headingRef}
          tabIndex={-1}
          className="bma-h1 bma-h1--banner"
        >
          {title}
        </h1>
        <p>{message}</p>
      </div>
      <div className="bma-field">
        <label htmlFor={`${ids}-err-situation`} className="bma-label">
          {copy.yourDescription}
        </label>
        <textarea
          ref={props.situationRef}
          id={`${ids}-err-situation`}
          className="bma-control bma-control--multiline"
          value={props.draft.situation}
          onChange={(e) => props.onChange(e.target.value)}
          aria-invalid={props.errors.situation ? true : undefined}
          aria-describedby={props.errors.situation ? errorId : undefined}
          rows={4}
        />
        {props.errors.situation && (
          <p id={errorId} className="bma-error">
            {props.errors.situation === "empty"
              ? copy.situationEmpty
              : copy.situationTooLong(length)}
          </p>
        )}
      </div>
      <div className="bma-row">
        {retryable ? (
          <Button className="bma-btn" onPress={props.onRetry}>
            <RotateCcw aria-hidden="true" focusable="false" size={18} />
            {copy.retry}
          </Button>
        ) : (
          <Button className="bma-btn" onPress={props.onFix}>
            <PencilLine aria-hidden="true" focusable="false" size={18} />
            {copy.fixInput}
          </Button>
        )}
      </div>
    </section>
  );
}
