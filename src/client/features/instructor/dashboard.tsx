import { copy as uiText, interpolate } from "../../lib/messages.js";
import { BookOpen, ExternalLink, Lock, RefreshCw, Search, Settings, Shield, ShieldCheck, Unlock } from "lucide-react";
import { lazy, Suspense, useMemo, useState } from "react";
import clsx from "clsx";
import type { CourseSebDefaults } from "../../../shared/models.js";
import { canEnableSebAssessment } from "../../../shared/models.js";
import {
  actionHeaders,
  apiErrorDetail,
  apiMessage,
  clientRequestError,
  errorMessage,
  onboardingRecovery,
  redirectForAuth,
  requestJson
} from "../../lib/api.js";
import { BrandMark } from "../../components/brand-mark.js";
import { EmptyState, RecoveryNotice, ToastRegion } from "../../components/feedback.js";
import { clientId } from "../../lib/id.js";
import { normalizeCourseDefaults } from "../../lib/settings.js";
import { OnboardingContext, OnboardingRecovery, QuizView, Toast } from "../../types.js";

const DefaultsDialog = lazy(async () => ({
  default: (await import("./defaults.js")).DefaultsDialog
}));
const InstructorSetupWizard = lazy(async () => ({
  default: (await import("./onboarding.js")).InstructorSetupWizard
}));
const SettingsDialog = lazy(async () => ({
  default: (await import("./settings-dialog.js")).SettingsDialog
}));

export function TeacherDashboard({ data }: { data: Record<string, any> }) {
  const [items, setItems] = useState<QuizView[]>(data.quizzes || []);
  const [settings, setSettings] = useState<Record<string, any>>(data.quizSebSettings || {});
  const [courseDefaults, setCourseDefaults] = useState<CourseSebDefaults>(() =>
    normalizeCourseDefaults(data.courseDefaults, data.courseId)
  );
  const [query, setQuery] = useState("");
  const [activeItem, setActiveItem] = useState<QuizView | null>(null);
  const [showDefaults, setShowDefaults] = useState(false);
  const [defaultsInitialSection, setDefaultsInitialSection] = useState<"password" | "urls" | "tools">("password");
  const [showSetupWizard, setShowSetupWizard] = useState(data.showSetupWizard === true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [recovery, setRecovery] = useState<OnboardingRecovery | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((item) => `${item.title} ${item.quizTypeDisplay || ""}`.toLowerCase().includes(normalized));
  }, [items, query]);

  const configuredCount = useMemo(
    () => items.filter((item) => settings[item.id]?.sebRequired).length,
    [items, settings]
  );
  const readyCount = useMemo(
    () => items.filter((item) => settings[item.id]?.sebRequired && item.readiness?.status === "ready").length,
    [items, settings]
  );
  const needsExitPassword = useMemo(
    () =>
      items.some(
        (item) => !settings[item.id]?.sebRequired && !canEnableSebAssessment(settings[item.id], courseDefaults)
      ),
    [courseDefaults, items, settings]
  );
  const onboarding = (data.onboarding || {}) as OnboardingContext;
  const courseSecurityReady =
    onboarding.courseSecurityReady === true || canEnableSebAssessment(undefined, courseDefaults);

  const openCourseSettings = (section: "password" | "urls" | "tools" = "password") => {
    setDefaultsInitialSection(section);
    setShowDefaults(true);
  };
  const handleRecovery = (value: unknown) => {
    const next = onboardingRecovery(value, "instructor");
    if (next) {
      setRecovery(next);
      pushToast("error", next.message);
    }
  };

  const pushToast = (tone: Toast["tone"], message: string) => {
    const id = clientId("toast");
    setToasts((current) => [...current, { id, tone, message }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 5200);
  };

  async function toggleSeb(item: QuizView) {
    const enabled = !!settings[item.id]?.sebRequired;
    if (!enabled && !canEnableSebAssessment(settings[item.id], courseDefaults)) {
      openCourseSettings("password");
      pushToast("error", uiText.instructorDashboard.setAnExitPasswordInSettingsBefore);
      return;
    }
    setBusyId(item.id);
    try {
      const body = await requestJson(
        `/api/quizzes/${encodeURIComponent(data.courseId)}/${encodeURIComponent(item.id)}/seb/${enabled ? "disable" : "enable"}`,
        { method: "POST", headers: actionHeaders(data.authToken) }
      );
      if (redirectForAuth(body)) return;
      if (!body.success) {
        handleRecovery(body);
        pushToast("error", apiMessage(body, uiText.instructorDashboard.theSafeOnlineExamSettingCouldNot));
      } else {
        setSettings((current) => ({
          ...current,
          [item.id]: body.setting || { ...current[item.id], sebRequired: !enabled }
        }));
        if (body.readiness) {
          setItems((current) =>
            current.map((candidate) =>
              candidate.id === item.id ? applyReadiness(candidate, body.readiness as QuizView["readiness"]) : candidate
            )
          );
        }
        pushToast(
          "success",
          enabled
            ? uiText.instructorDashboard.safeOnlineExamDisabled
            : apiMessage(
                body,
                item.published === true
                  ? uiText.instructorDashboard.safeOnlineExamEnabled
                  : uiText.instructorDashboard.safeOnlineExamConfiguredPublishAndCheck
              )
        );
      }
    } catch (error) {
      handleRecovery(error);
      pushToast("error", errorMessage(error, uiText.instructorDashboard.theSafeOnlineExamSettingCouldNot));
    } finally {
      setBusyId(null);
    }
  }

  async function refresh() {
    setBusyId("refresh");
    try {
      const body = await requestJson(`/api/quizzes/course/${encodeURIComponent(data.courseId)}/refresh`, {
        method: "POST",
        headers: actionHeaders(data.authToken)
      });
      if (redirectForAuth(body)) return;
      if (body.success) {
        const readinessById = new Map<string, QuizView["readiness"]>(
          (Array.isArray(body.readiness) ? body.readiness : []).map((value: any) => [String(value.id), value])
        );
        setItems((current) =>
          Array.isArray(body.assessments)
            ? (body.assessments as QuizView[])
            : current.map((item) => {
                const readiness = readinessById.get(item.id);
                return readiness ? applyReadiness(item, readiness) : item;
              })
        );
        const blockedReadiness = (Array.isArray(body.readiness) ? body.readiness : []).filter(
          (value: any) => settings[String(value.id)]?.sebRequired && value.status !== "ready"
        );
        const onlyScheduled =
          blockedReadiness.length > 0 && blockedReadiness.every((value: any) => value.status === "not_yet_open");
        pushToast(
          body.blockedCount > 0 && !onlyScheduled ? "error" : "success",
          onlyScheduled
            ? interpolate(uiText.instructorDashboard.scheduledReadiness, {
                ready: body.readyCount || 0,
                blocked: body.blockedCount || 0
              })
            : interpolate(uiText.instructorDashboard.blockedReadiness, {
                ready: body.readyCount || 0,
                blocked: body.blockedCount || 0
              })
        );
      } else {
        handleRecovery(body);
        pushToast("error", apiMessage(body, uiText.instructorDashboard.couldNotRefreshCanvasContent));
      }
    } catch (error) {
      handleRecovery(error);
      pushToast("error", errorMessage(error, uiText.instructorDashboard.couldNotRefreshCanvasContent));
    } finally {
      setBusyId(null);
    }
  }

  async function saveCourseDefaults(
    next: CourseSebDefaults,
    successMessage = uiText.instructorDashboard.courseDefaultsSaved
  ) {
    const body = await requestJson(`/api/quizzes/course/${encodeURIComponent(data.courseId)}/defaults`, {
      method: "PUT",
      headers: { "content-type": "application/json", ...actionHeaders(data.authToken) },
      body: JSON.stringify(next)
    });
    if (redirectForAuth(body)) return;
    if (!body.success) {
      handleRecovery(body);
      throw clientRequestError(
        typeof body.error_code === "string" ? body.error_code : undefined,
        undefined,
        apiErrorDetail(body.message)
      );
    }
    setCourseDefaults(normalizeCourseDefaults(body.defaults, data.courseId));
    if (successMessage) {
      pushToast("success", successMessage);
    }
  }

  async function completeSetupWizard(next: CourseSebDefaults) {
    await saveCourseDefaults({ ...next, setupCompleted: true }, "");
    setShowSetupWizard(false);
    pushToast("success", uiText.instructorDashboard.courseSetupCompleteYouCanNowEnable);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="topbar-title">
          <BrandMark />
          <div>
            <h1>{uiText.instructorDashboard.safeOnlineExam}</h1>
            <p>
              {data.courseName || interpolate(uiText.instructorDashboard.courseCourseId, { courseId: data.courseId })}
            </p>
          </div>
        </div>
        <div className="topbar-actions">
          <div className="stat-pill">
            <span>{uiText.instructorDashboard.total}</span>
            <strong>{items.length}</strong>
          </div>
          <div className="stat-pill active">
            <span>{uiText.instructorDashboard.ready}</span>
            <strong>{readyCount}</strong>
          </div>
          <div className="stat-pill">
            <span>{uiText.instructorDashboard.configured}</span>
            <strong>{configuredCount}</strong>
          </div>
          <button
            className="icon-button"
            onClick={refresh}
            disabled={busyId === "refresh"}
            title={uiText.instructorDashboard.refreshCanvasContent}
          >
            <RefreshCw size={18} />
          </button>
          <button
            className="button secondary header-settings-button"
            type="button"
            onClick={() => openCourseSettings()}
          >
            <Settings size={16} />
            {uiText.instructorDashboard.settings}
          </button>
        </div>
      </header>

      <Suspense fallback={<InstructorDialogLoadingFallback />}>
        {showSetupWizard && (
          <InstructorSetupWizard
            courseName={
              data.courseName || interpolate(uiText.instructorDashboard.courseCourseId, { courseId: data.courseId })
            }
            defaults={courseDefaults}
            securityReady={courseSecurityReady}
            enabledAssessmentCount={onboarding.enabledAssessmentCount || configuredCount}
            required={onboarding.courseSetupComplete !== true && courseDefaults.setupCompleted !== true}
            onClose={() => setShowSetupWizard(false)}
            onComplete={completeSetupWizard}
          />
        )}
      </Suspense>

      {recovery && <RecoveryNotice recovery={recovery} onDismiss={() => setRecovery(null)} />}

      <section className="work-surface assessment-surface">
        <div className="list-header">
          <div>
            <h2>{uiText.instructorDashboard.assessments}</h2>
          </div>
          <div className="search">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={uiText.instructorDashboard.searchQuizzes}
            />
          </div>
        </div>
        {needsExitPassword && (
          <div className="notice error">
            <Lock size={17} />
            {uiText.instructorDashboard.setAnExitPasswordInCourseDefaults}
          </div>
        )}
        <div className="content-list">
          {filtered.map((item) => {
            const setting = settings[item.id] || {};
            const enabled = !!setting.sebRequired;
            const canEnable = enabled || canEnableSebAssessment(setting, courseDefaults);
            const ready = enabled && item.readiness?.status === "ready";
            const availabilityWindow = enabled ? availabilityWindowLabel(item.unlockAt, item.lockAt) : null;
            return (
              <article className="content-row teacher-row" key={item.id}>
                <div className="content-main">
                  <span className="assessment-icon" aria-hidden="true">
                    <BookOpen size={18} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      {item.quizTypeDisplay || item.contentType || uiText.instructorDashboard.canvasContent}
                      <span className={clsx("assessment-status", ready && "enabled")}>
                        {ready ? <ShieldCheck size={13} /> : <Shield size={13} />}
                        {enabled
                          ? readinessMessage(item.readiness?.status)
                          : uiText.instructorDashboard.browserNotRequired}
                      </span>
                      {enabled && (
                        <span className="assessment-status">
                          {uiText.instructorDashboard.canvas}{" "}
                          {publicationLabel(
                            item.readiness?.publicationStatus || item.publication?.status,
                            item.published
                          )}
                        </span>
                      )}
                    </p>
                    {availabilityWindow && <p className="muted">{availabilityWindow}</p>}
                  </div>
                </div>
                <div className="row-actions">
                  {item.htmlUrl && (
                    <a
                      className="icon-button"
                      href={item.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={uiText.instructorDashboard.openInCanvas}
                    >
                      <ExternalLink size={17} />
                    </a>
                  )}
                  {enabled && (
                    <button
                      className="icon-button"
                      onClick={() => setActiveItem(item)}
                      title={uiText.instructorDashboard.quizSettings}
                    >
                      <Settings size={17} />
                    </button>
                  )}
                  <button
                    className={clsx("button", enabled ? "danger" : "primary")}
                    onClick={() => toggleSeb(item)}
                    disabled={busyId === item.id || !canEnable}
                    title={
                      canEnable
                        ? enabled
                          ? uiText.instructorDashboard.disableSafeOnlineExam
                          : uiText.instructorDashboard.enableSafeOnlineExam
                        : uiText.instructorDashboard.setAnExitPasswordInCourseDefaultsEnablingSafeOnlineExam
                    }
                  >
                    {enabled ? <Unlock size={16} /> : <Lock size={16} />}
                    {enabled ? uiText.instructorDashboard.disable : uiText.instructorDashboard.enable}
                  </button>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <EmptyState
              title={
                items.length === 0
                  ? uiText.instructorDashboard.noQuizzesInThisCourse
                  : uiText.instructorDashboard.noQuizzesFound
              }
              message={items.length === 0 ? undefined : uiText.instructorDashboard.tryADifferentSearch}
            />
          )}
        </div>
      </section>

      <Suspense fallback={<InstructorDialogLoadingFallback />}>
        {activeItem && (
          <SettingsDialog
            item={activeItem}
            courseId={data.courseId}
            userId={data.userId}
            authToken={data.authToken}
            setting={settings[activeItem.id] || {}}
            courseDefaults={courseDefaults}
            onClose={() => setActiveItem(null)}
            onSaved={(saved) => {
              setSettings((current) => ({ ...current, [activeItem.id]: saved.setting || saved }));
              setActiveItem(null);
              pushToast("success", uiText.instructorDashboard.quizSettingsSaved);
            }}
            onReset={(saved) => {
              setSettings((current) => ({ ...current, [activeItem.id]: saved.setting || saved }));
              pushToast("success", uiText.instructorDashboard.quizResetToCourseDefaults);
            }}
          />
        )}

        {showDefaults && (
          <DefaultsDialog
            defaults={courseDefaults}
            courseId={data.courseId}
            authToken={data.authToken}
            initialSection={defaultsInitialSection}
            onClose={() => setShowDefaults(false)}
            onSave={async (next) => {
              await saveCourseDefaults({ ...next, setupCompleted: courseDefaults.setupCompleted === true });
              setShowDefaults(false);
            }}
          />
        )}
      </Suspense>

      <ToastRegion toasts={toasts} onDismiss={(id) => setToasts((current) => current.filter((t) => t.id !== id))} />
    </main>
  );
}

function publicationLabel(status?: string, published?: boolean | null): string {
  if (status === "published") return uiText.instructorDashboard.published;
  if (status === "unpublished") return uiText.instructorDashboard.unpublished;
  if (status === "conflict") return uiText.instructorDashboard.needsReview;
  if (status === "unknown") return uiText.instructorDashboard.needsRefresh;
  if (published === true) return uiText.instructorDashboard.published;
  if (published === false) return uiText.instructorDashboard.unpublished;
  return uiText.instructorDashboard.needsRefresh;
}

function applyReadiness(item: QuizView, readiness: QuizView["readiness"]): QuizView {
  if (!readiness) return item;
  return {
    ...item,
    readiness,
    published:
      readiness.publicationStatus === "published" ? true : readiness.publicationStatus === "unpublished" ? false : null,
    publication: {
      ...item.publication,
      status: readiness.publicationStatus,
      confidence: readiness.publicationConfidence,
      checkedAt: readiness.verifiedAt || undefined
    },
    unlockAt: readiness.unlockAt,
    lockAt: readiness.lockAt
  };
}

function formatCanvasTime(value?: string | null): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isFinite(parsed.getTime()) ? parsed.toLocaleString() : null;
}

function availabilityWindowLabel(unlockAt?: string | null, lockAt?: string | null): string | null {
  const opens = formatCanvasTime(unlockAt);
  const closes = formatCanvasTime(lockAt);
  const parts = [
    opens ? interpolate(uiText.instructorDashboard.opensAt, { opens: opens }) : null,
    closes ? interpolate(uiText.instructorDashboard.closesAt, { closes: closes }) : null
  ].filter((value): value is string => !!value);
  return parts.length > 0 ? parts.join(" · ") : null;
}

function readinessMessage(status?: string): string {
  switch (status) {
    case "ready":
      return uiText.instructorDashboard.ready;
    case "configured_unpublished":
      return uiText.instructorDashboard.configuredPublishInCanvas;
    case "not_yet_open":
      return uiText.instructorDashboard.configuredNotOpenYet;
    case "closed":
      return uiText.instructorDashboard.configuredClosed;
    case "publication_conflict":
      return uiText.instructorDashboard.configuredReviewCanvasStatus;
    case "publication_unknown":
    case "canvas_stale":
      return uiText.instructorDashboard.configuredRefreshNeeded;
    case "canvas_missing":
      return uiText.instructorDashboard.configuredNotFoundInCanvas;
    case "settings_incomplete":
      return uiText.instructorDashboard.configuredFinishSetup;
    default:
      return uiText.instructorDashboard.configuredNotReady;
  }
}

function InstructorDialogLoadingFallback() {
  return (
    <div className="dialog-backdrop" role="presentation">
      <section className="dialog" role="status" aria-label={uiText.instructorDashboard.loadingAssessmentSettings}>
        <RefreshCw className="spin" size={18} />
        {uiText.instructorDashboard.loadingSettingsInline}
      </section>
    </div>
  );
}
