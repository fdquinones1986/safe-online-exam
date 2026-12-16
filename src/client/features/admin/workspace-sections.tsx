import { copy as uiText, interpolate } from "../../lib/messages.js";
import {
  BookOpen,
  Calculator,
  ChevronDown,
  Eye,
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Trash2,
  Unlock
} from "lucide-react";
import clsx from "clsx";
import { SecretPanel } from "./secret-panel.js";
import type { AdminCourseView, AdminOverview, AdminToolPresetView, RevealedSecrets } from "../../types.js";

function adminReadinessLabel(status?: string): string {
  switch (status) {
    case "ready":
      return uiText.adminWorkspaceSections.ready;
    case "configured_unpublished":
      return uiText.adminWorkspaceSections.configuredUnpublished;
    case "not_yet_open":
      return uiText.adminWorkspaceSections.configuredOpensLater;
    case "closed":
      return uiText.adminWorkspaceSections.configuredClosed;
    case "publication_conflict":
      return uiText.adminWorkspaceSections.configuredReviewCanvasStatus;
    case "publication_unknown":
    case "canvas_stale":
      return uiText.adminWorkspaceSections.configuredRefreshNeeded;
    case "canvas_missing":
      return uiText.adminWorkspaceSections.configuredNotFoundInCanvas;
    case "settings_incomplete":
      return uiText.adminWorkspaceSections.configuredFinishSetup;
    default:
      return uiText.adminWorkspaceSections.configuredNotReady;
  }
}

interface AdminCoursesSectionProps {
  overview: AdminOverview | null;
  loading: boolean;
  courses: AdminCourseView[];
  selectedCourseId: string;
  selectedCourse: AdminCourseView | null;
  query: string;
  includePast: boolean;
  revealed: Record<string, RevealedSecrets>;
  isBusy: (key: string) => boolean;
  onConnect: () => void;
  onQuery: (value: string) => void;
  onIncludePast: (value: boolean) => void;
  onOperationalTerm: (termId: string) => void;
  onSelectCourse: (courseId: string) => void;
  onLoadMore: () => void;
  onReveal: (key: string, url: string) => void;
  onRotateCourseQuitPassword: (course: AdminCourseView) => void;
  onMutate: (key: string, url: string, init: RequestInit, successMessage: string) => void;
  onResetCourse: (course: AdminCourseView) => void;
}

export function AdminCoursesSection({
  overview,
  loading,
  courses,
  selectedCourseId,
  selectedCourse,
  query,
  includePast,
  revealed,
  isBusy,
  onConnect,
  onQuery,
  onIncludePast,
  onOperationalTerm,
  onSelectCourse,
  onLoadMore,
  onReveal,
  onRotateCourseQuitPassword,
  onMutate,
  onResetCourse
}: AdminCoursesSectionProps) {
  return (
    <section
      className="work-surface admin-surface"
      id="admin-panel-courses"
      role="tabpanel"
      aria-labelledby="admin-tab-courses"
    >
      <aside className="admin-course-sidebar">
        <div className="admin-sidebar-heading">
          <div>
            <span className="section-kicker">{uiText.adminWorkspaceSections.safeOnlineExam}</span>
            <h2>{uiText.adminWorkspaceSections.configuredCourses}</h2>
          </div>
          <button className="button primary small" type="button" onClick={onConnect}>
            <Plus size={14} />
            {uiText.adminWorkspaceSections.connect}
          </button>
        </div>
        <div className="search admin-search">
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder={uiText.adminWorkspaceSections.searchNameCodeTeacherTermOrID}
            aria-label={uiText.adminWorkspaceSections.searchConfiguredCourses}
          />
        </div>
        <div className="admin-course-scope-controls">
          <label>
            {uiText.adminWorkspaceSections.operationalTerm}
            <select
              value={overview?.operationalTerm?.id || ""}
              disabled={isBusy("operational-term") || !overview?.terms?.length}
              onChange={(event) => onOperationalTerm(event.target.value)}
            >
              {!overview?.terms?.length && (
                <option value="">{uiText.adminWorkspaceSections.noActiveCanvasTerms}</option>
              )}
              {(overview?.terms || []).map((term) => (
                <option value={term.id} key={term.id}>
                  {term.name}
                </option>
              ))}
            </select>
          </label>
          <label className="checkbox-line compact">
            <input type="checkbox" checked={includePast} onChange={(event) => onIncludePast(event.target.checked)} />
            {uiText.adminWorkspaceSections.showPastAndOtherCourses}
          </label>
        </div>
        <div className="admin-course-list">
          {loading && !overview && (
            <div className="admin-loading">
              <RefreshCw className="spin" size={18} />
              {uiText.adminWorkspaceSections.loadingConfiguredCourses}
            </div>
          )}
          {!loading && !courses.length && (
            <div className="empty-line">
              {query
                ? uiText.adminWorkspaceSections.noMatchingConfiguredCourses
                : includePast
                  ? uiText.adminWorkspaceSections.noCoursesHaveConfiguredSafeOnlineExam
                  : uiText.adminWorkspaceSections.noConfiguredCoursesAreActiveInThe}
            </div>
          )}
          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              className={clsx("admin-course-row", selectedCourseId === course.id && "selected")}
              onClick={() => onSelectCourse(course.id)}
            >
              <span>
                <strong>{course.name}</strong>
                <small>
                  {course.courseCode || interpolate(uiText.adminWorkspaceSections.courseId, { id: course.id })}
                </small>
              </span>
              <span
                className={clsx("admin-count", course.enabledAssessmentCount > 0 && "active")}
                title={interpolate(
                  uiText.adminWorkspaceSections.enabledassessmentcountOfAssessmentCountAssessmentsRequireSafeOnline,
                  { enabledAssessmentCount: course.enabledAssessmentCount, assessmentCount: course.assessmentCount }
                )}
              >
                {course.enabledAssessmentCount}/{course.assessmentCount}
              </span>
            </button>
          ))}
          {!!overview?.nextCourseCursor && (
            <button
              className="button secondary admin-load-more"
              type="button"
              disabled={isBusy("courses:more")}
              onClick={onLoadMore}
            >
              <ChevronDown size={15} />{" "}
              {isBusy("courses:more")
                ? uiText.adminWorkspaceSections.loading
                : uiText.adminWorkspaceSections.loadMoreCourses}
            </button>
          )}
        </div>
      </aside>

      <div className="admin-course-detail">
        {selectedCourse ? (
          <>
            <div className="admin-detail-header">
              <div>
                <span className="section-kicker">
                  {uiText.adminWorkspaceSections.course}
                  {selectedCourse.id}
                </span>
                <h2>{selectedCourse.name}</h2>
                <p>
                  {selectedCourse.courseCode || uiText.adminWorkspaceSections.noCourseCode} ·{" "}
                  {adminCourseStateLabel(selectedCourse.workflowState)}
                </p>
              </div>
              <div className="admin-detail-actions">
                <button
                  className="button secondary compact"
                  type="button"
                  disabled={isBusy(`course:${selectedCourse.id}`)}
                  onClick={() =>
                    onReveal(
                      `course:${selectedCourse.id}`,
                      `/api/admin/courses/${encodeURIComponent(selectedCourse.id)}/passwords/reveal`
                    )
                  }
                >
                  <KeyRound size={15} />
                  {uiText.adminWorkspaceSections.coursePasswords}
                </button>
                <button
                  className="button secondary compact"
                  type="button"
                  disabled={isBusy(`rotate-password:${selectedCourse.id}`)}
                  onClick={() => onRotateCourseQuitPassword(selectedCourse)}
                >
                  <RefreshCw size={15} />
                  {uiText.adminWorkspaceSections.rotateExitPassword}
                </button>
                <button
                  className="button primary compact"
                  type="button"
                  disabled={isBusy(`refresh:${selectedCourse.id}`)}
                  onClick={() =>
                    onMutate(
                      `refresh:${selectedCourse.id}`,
                      `/api/admin/courses/${encodeURIComponent(selectedCourse.id)}/refresh`,
                      { method: "POST" },
                      uiText.adminWorkspaceSections.courseContentRefreshedFromCanvas
                    )
                  }
                >
                  <RefreshCw className={isBusy(`refresh:${selectedCourse.id}`) ? "spin" : ""} size={15} />
                  {uiText.adminWorkspaceSections.refreshCourse}
                </button>
                <button
                  className="button danger compact"
                  type="button"
                  disabled={isBusy(`reset-course:${selectedCourse.id}`)}
                  onClick={() => onResetCourse(selectedCourse)}
                >
                  <Trash2 size={15} />
                  {uiText.adminWorkspaceSections.resetCourse}
                </button>
              </div>
            </div>
            <SecretPanel secret={revealed[`course:${selectedCourse.id}`]} />
            {!!overview?.toolPresets?.length && (
              <section className="admin-course-presets">
                <div className="admin-course-presets-heading">
                  <div>
                    <strong>{uiText.adminWorkspaceSections.approvedToolsForThisCourse}</strong>
                    <small>{uiText.adminWorkspaceSections.assignedToolsAreAvailableToInstructorsCourse}</small>
                  </div>
                  <span>
                    {selectedCourse.adminToolPresetIds?.length || 0}
                    {uiText.adminWorkspaceSections.of}
                    {overview.toolPresets.length}
                    {uiText.adminWorkspaceSections.assigned}
                  </span>
                </div>
                <div className="admin-course-preset-list">
                  {overview.toolPresets.map((preset) => {
                    const assigned = selectedCourse.adminToolPresetIds?.includes(preset.id) === true;
                    return (
                      <label className={clsx("admin-course-preset-option", assigned && "assigned")} key={preset.id}>
                        <input
                          type="checkbox"
                          checked={assigned}
                          disabled={isBusy(`assign-preset:${preset.id}`)}
                          onChange={(event) =>
                            onMutate(
                              `assign-preset:${preset.id}`,
                              `/api/admin/tool-presets/${encodeURIComponent(preset.id)}/courses/${encodeURIComponent(selectedCourse.id)}`,
                              { method: "PUT", body: JSON.stringify({ assigned: event.target.checked }) },
                              event.target.checked
                                ? interpolate(uiText.adminWorkspaceSections.nameIsNowAvailableInThisCourse, {
                                    name: preset.name
                                  })
                                : interpolate(uiText.adminWorkspaceSections.nameWasRemovedFromThisCourse, {
                                    name: preset.name
                                  })
                            )
                          }
                        />
                        <span className="admin-course-preset-icon">
                          <Calculator size={16} />
                        </span>
                        <span className="admin-course-preset-copy">
                          <strong>{preset.name}</strong>
                          <small>{preset.tool.url}</small>
                        </span>
                        <span className={clsx("admin-assignment-state", assigned && "assigned")}>
                          {assigned
                            ? uiText.adminWorkspaceSections.assignedTab
                            : uiText.adminWorkspaceSections.available}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}
            <div className="admin-assessment-heading">
              <div>
                <h3>{uiText.adminWorkspaceSections.assessments}</h3>
              </div>
              <span>
                {selectedCourse.enabledAssessmentCount}
                {uiText.adminWorkspaceSections.configured}
                {selectedCourse.assessmentCount}
                {uiText.adminWorkspaceSections.total}
              </span>
            </div>
            <div className="admin-assessment-list">
              {(selectedCourse.assessments || []).map((assessment) => {
                const route = `/api/admin/courses/${encodeURIComponent(selectedCourse.id)}/assessments/${encodeURIComponent(assessment.id)}`;
                const secretKey = `assessment:${assessment.id}`;
                return (
                  <article
                    className={clsx("admin-assessment-row", assessment.sebRequired && "enabled")}
                    key={assessment.id}
                  >
                    <div className="admin-assessment-main">
                      <span className="assessment-icon" aria-hidden="true">
                        <BookOpen size={16} />
                      </span>
                      <div>
                        <strong>{assessment.title}</strong>
                        <small>
                          {assessment.contentType === "NEW_QUIZ"
                            ? uiText.adminWorkspaceSections.newQuiz
                            : uiText.adminWorkspaceSections.classicQuiz}{" "}
                          ·{" "}
                          {assessment.publicationStatus === "conflict"
                            ? uiText.adminWorkspaceSections.canvasStatusNeedsReview
                            : assessment.publicationStatus === "unknown"
                              ? uiText.adminWorkspaceSections.canvasStatusUnavailable
                              : assessment.published === true
                                ? uiText.adminWorkspaceSections.published
                                : assessment.published === false
                                  ? uiText.adminWorkspaceSections.unpublished
                                  : uiText.adminWorkspaceSections.canvasStatusUnavailable}
                          {assessment.sebRequired ? ` · ${adminReadinessLabel(assessment.readinessStatus)}` : ""}
                        </small>
                      </div>
                    </div>
                    <div className="admin-assessment-actions">
                      <span className={clsx("status-pill", assessment.sebRequired ? "enabled" : "disabled")}>
                        {assessment.sebRequired ? <ShieldCheck size={13} /> : <Shield size={13} />}
                        {assessment.sebRequired
                          ? uiText.adminWorkspaceSections.requiresSafeExamBrowser
                          : uiText.adminWorkspaceSections.browserNotRequired}
                      </span>
                      {assessment.sebRequired ? (
                        <>
                          <button
                            className="button secondary compact"
                            type="button"
                            disabled={isBusy(secretKey)}
                            onClick={() => onReveal(secretKey, `${route}/passwords/reveal`)}
                          >
                            <Eye size={15} />
                            {uiText.adminWorkspaceSections.revealPasswords}
                          </button>
                          <button
                            className="button secondary compact"
                            type="button"
                            disabled={isBusy(`reset:${assessment.id}`)}
                            onClick={() =>
                              onMutate(
                                `reset:${assessment.id}`,
                                `${route}/reset-defaults`,
                                { method: "POST" },
                                uiText.adminWorkspaceSections.assessmentResetToTheCourseDefaults
                              )
                            }
                          >
                            <RefreshCw size={15} />
                            {uiText.adminWorkspaceSections.resetSettings}
                          </button>
                          <button
                            className="button secondary compact"
                            type="button"
                            disabled={isBusy(`reset-password:${assessment.id}`)}
                            onClick={() =>
                              window.confirm(uiText.adminWorkspaceSections.resetThisAssessmentSExitPasswordTo) &&
                              onMutate(
                                `reset-password:${assessment.id}`,
                                `${route}/quit-password/reset`,
                                { method: "POST" },
                                uiText.adminWorkspaceSections.assessmentExitPasswordResetToTheCourse
                              )
                            }
                          >
                            <KeyRound size={15} />
                            {uiText.adminWorkspaceSections.resetExitPassword}
                          </button>
                          <button
                            className="button secondary compact"
                            type="button"
                            disabled={isBusy(`code:${assessment.id}`)}
                            onClick={() =>
                              onMutate(
                                `code:${assessment.id}`,
                                `${route}/regenerate-code`,
                                { method: "POST" },
                                uiText.adminWorkspaceSections.canvasAccessCodeRotated
                              )
                            }
                          >
                            <KeyRound size={15} />
                            {uiText.adminWorkspaceSections.rotateAccessCode}
                          </button>
                          <button
                            className="button danger compact"
                            type="button"
                            disabled={isBusy(`seb:${assessment.id}`)}
                            onClick={() =>
                              onMutate(
                                `seb:${assessment.id}`,
                                `${route}/seb`,
                                { method: "PUT", body: JSON.stringify({ required: false }) },
                                uiText.adminWorkspaceSections.safeOnlineExamDisabledForThisAssessment
                              )
                            }
                          >
                            <Unlock size={15} />
                            {uiText.adminWorkspaceSections.disable}
                          </button>
                        </>
                      ) : (
                        <button
                          className="button primary compact"
                          type="button"
                          disabled={isBusy(`seb:${assessment.id}`)}
                          onClick={() =>
                            onMutate(
                              `seb:${assessment.id}`,
                              `${route}/seb`,
                              { method: "PUT", body: JSON.stringify({ required: true }) },
                              uiText.adminWorkspaceSections.safeOnlineExamEnabledForThisAssessment
                            )
                          }
                        >
                          <Lock size={15} />
                          {uiText.adminWorkspaceSections.enableSafeOnlineExam}
                        </button>
                      )}
                    </div>
                    {assessment.sebRequired && <SecretPanel secret={revealed[secretKey]} compact />}
                  </article>
                );
              })}
              {!selectedCourse.assessments?.length && (
                <div className="empty-state">
                  <BookOpen size={28} />
                  <strong>{uiText.adminWorkspaceSections.noSyncedAssessments}</strong>
                  <span>{uiText.adminWorkspaceSections.refreshThisCourseToDiscoverClassicQuizzes}</span>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <BookOpen size={30} />
            <strong>{uiText.adminWorkspaceSections.selectACourse}</strong>
            <span>{uiText.adminWorkspaceSections.chooseACanvasCourseToInspectIts}</span>
          </div>
        )}
      </div>
    </section>
  );
}

interface AdminInstitutionSectionProps {
  presets: AdminToolPresetView[];
  isBusy: (key: string) => boolean;
  onCreate: () => void;
  onRollout: (preset: AdminToolPresetView) => void;
  onRetry: (presetId: string) => void;
  onEdit: (preset: AdminToolPresetView) => void;
  onDelete: (preset: AdminToolPresetView) => void;
}

export function AdminInstitutionSection({
  presets,
  isBusy,
  onCreate,
  onRollout,
  onRetry,
  onEdit,
  onDelete
}: AdminInstitutionSectionProps) {
  return (
    <section
      className="work-surface admin-settings-surface"
      id="admin-panel-institution"
      role="tabpanel"
      aria-labelledby="admin-tab-institution"
    >
      <div className="admin-page-heading">
        <div>
          <span className="section-kicker">{uiText.adminWorkspaceSections.institutionWideSettings}</span>
          <h2>{uiText.adminWorkspaceSections.approvedExamTools}</h2>
          <p>{uiText.adminWorkspaceSections.defineTrustedLaunchURLsAndResourceRules}</p>
        </div>
        <button className="button primary compact" type="button" onClick={onCreate}>
          <Plus size={15} />
          {uiText.adminWorkspaceSections.newExamTool}
        </button>
      </div>
      <div className="admin-settings-section-heading">
        <div className="admin-settings-icon">
          <Calculator size={18} />
        </div>
        <div>
          <strong>{uiText.adminWorkspaceSections.examToolLibrary}</strong>
          <small>{uiText.adminWorkspaceSections.instructorsCanUseAssignedToolsWithoutEntering}</small>
        </div>
        <span>
          {presets.length}
          {uiText.adminWorkspaceSections.tools}
        </span>
      </div>
      <div className="admin-preset-grid">
        {presets.map((preset) => (
          <article className="admin-preset-card" key={preset.id}>
            <div className="admin-preset-card-header">
              <span className="admin-preset-icon">
                <Calculator size={18} />
              </span>
              <div>
                <strong>{preset.name}</strong>
                <small>{preset.description || uiText.adminWorkspaceSections.noDescription}</small>
              </div>
            </div>
            <div className="admin-preset-url">
              <span>{uiText.adminWorkspaceSections.launchURL}</span>
              <code title={preset.tool.url}>{preset.tool.url}</code>
            </div>
            <footer className="admin-preset-card-footer">
              <div className="admin-preset-rollout-status">
                <span>
                  <BookOpen size={14} />
                  {interpolate(
                    preset.assignedCourseCount === 1
                      ? uiText.adminWorkspaceSections.assignedOne
                      : uiText.adminWorkspaceSections.assignedOther,
                    { count: preset.assignedCourseCount }
                  )}
                </span>
                {!!preset.pendingAssignmentCount && (
                  <small>
                    {preset.pendingAssignmentCount}
                    {uiText.adminWorkspaceSections.pending}
                  </small>
                )}
                {!!preset.failedAssignmentCount && (
                  <small className="error">
                    {preset.failedAssignmentCount}
                    {uiText.adminWorkspaceSections.needRetry}
                  </small>
                )}
              </div>
              <div className="admin-preset-actions">
                <button className="button primary compact" type="button" onClick={() => onRollout(preset)}>
                  <BookOpen size={15} />
                  {uiText.adminWorkspaceSections.assignCourses}
                </button>
                {!!preset.failedAssignmentCount && (
                  <button
                    className="button secondary compact"
                    type="button"
                    disabled={isBusy(`retry-preset:${preset.id}`)}
                    onClick={() => onRetry(preset.id)}
                  >
                    <RefreshCw size={15} />
                    {uiText.adminWorkspaceSections.retry}
                  </button>
                )}
                <button className="button secondary compact" type="button" onClick={() => onEdit(preset)}>
                  <Settings size={15} />
                  {uiText.adminWorkspaceSections.edit}
                </button>
                <button
                  className="button secondary danger compact"
                  type="button"
                  disabled={isBusy(`delete-preset:${preset.id}`)}
                  onClick={() => onDelete(preset)}
                >
                  <Trash2 size={15} />
                  {uiText.adminWorkspaceSections.delete}
                </button>
              </div>
            </footer>
          </article>
        ))}
        {!presets.length && (
          <div className="empty-state admin-settings-empty">
            <Calculator size={30} />
            <strong>{uiText.adminWorkspaceSections.noApprovedExamTools}</strong>
            <span>{uiText.adminWorkspaceSections.createAToolForServicesSuchAs}</span>
            <button className="button primary compact" type="button" onClick={onCreate}>
              <Plus size={15} />
              {uiText.adminWorkspaceSections.createFirstExamTool}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function adminCourseStateLabel(state?: string | null): string {
  switch (state) {
    case "available":
      return uiText.adminWorkspaceSections.active;
    case "completed":
      return uiText.adminWorkspaceSections.completed;
    case "created":
    case "unpublished":
      return uiText.adminWorkspaceSections.unpublished;
    case "deleted":
      return uiText.adminWorkspaceSections.deleted;
    default:
      return uiText.adminWorkspaceSections.canvasStatusUnavailable;
  }
}
