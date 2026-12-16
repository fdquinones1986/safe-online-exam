import { copy as uiText, interpolate } from "../../lib/messages.js";
import { AlertCircle, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { errorMessage, persistStudentReadinessPromptDismissal } from "../../lib/api.js";
import { BrandMark } from "../../components/brand-mark.js";
import { EmptyState } from "../../components/feedback.js";
import { SebLaunchButton } from "../seb/launch.js";
import { SebSetupCheckDialog } from "../seb/setup-check.js";
import { OnboardingContext, StudentQuizView } from "../../types.js";

export function StudentDashboard({ data }: { data: Record<string, any> }) {
  const quizzes: StudentQuizView[] = data.quizzes || [];
  const onboarding = (data.onboarding || {}) as OnboardingContext;
  const [showSetupCheck, setShowSetupCheck] = useState(false);
  const [showReadinessBanner, setShowReadinessBanner] = useState(onboarding.readinessRecommended !== false);
  const [dismissingReadinessBanner, setDismissingReadinessBanner] = useState(false);
  const [readinessBannerError, setReadinessBannerError] = useState("");

  const dismissReadinessBanner = async () => {
    if (dismissingReadinessBanner) return;
    setDismissingReadinessBanner(true);
    setReadinessBannerError("");
    try {
      await persistStudentReadinessPromptDismissal(data.configGrantToken);
      setShowReadinessBanner(false);
    } catch (error) {
      setReadinessBannerError(errorMessage(error, uiText.studentIndex.theReminderCouldNotBeDismissedTry));
    } finally {
      setDismissingReadinessBanner(false);
    }
  };

  return (
    <main className="app-shell student-shell">
      <header className="topbar">
        <div className="topbar-title">
          <BrandMark />
          <div>
            <h1>{uiText.studentIndex.safeOnlineExam}</h1>
            <p>{data.courseName || interpolate(uiText.studentIndex.courseValue, { value: data.courseId || "" })}</p>
          </div>
        </div>
        <div className="topbar-actions">
          <div className="stat-pill active">
            <span>{uiText.studentIndex.available}</span>
            <strong>{quizzes.length}</strong>
          </div>
          <button className="button secondary" onClick={() => setShowSetupCheck(true)}>
            <ShieldCheck size={16} />
            {uiText.studentIndex.setupCheck}
          </button>
        </div>
      </header>

      {showReadinessBanner && (
        <section className="onboarding-card student-onboarding-card" aria-labelledby="student-ready-title">
          <div>
            <span className="section-kicker">{uiText.studentIndex.beforeYourFirstQuiz}</span>
            <h2 id="student-ready-title">{uiText.studentIndex.checkThisComputerWhenYouHaveA}</h2>
            <p>{uiText.studentIndex.theOptionalCheckConfirmsYourCanvasConnection}</p>
            {readinessBannerError && (
              <p className="field-error" role="alert">
                {readinessBannerError}
              </p>
            )}
          </div>
          <div className="student-onboarding-actions">
            <button className="button secondary" type="button" onClick={() => setShowSetupCheck(true)}>
              <ShieldCheck size={16} />
              {uiText.studentIndex.runSetupCheck}
            </button>
            <button
              className="icon-button"
              type="button"
              onClick={() => void dismissReadinessBanner()}
              disabled={dismissingReadinessBanner}
              title={uiText.studentIndex.dismissSetupCheckReminder}
              aria-label={uiText.studentIndex.dismissSetupCheckReminder}
            >
              <X size={17} />
            </button>
          </div>
        </section>
      )}

      <section className="work-surface">
        <div className="list-header">
          <div>
            <h2>{uiText.studentIndex.quizzes}</h2>
            <p>{uiText.studentIndex.openEachQuizInSafeExamBrowser}</p>
          </div>
        </div>
        {data.availabilityIncomplete === true && quizzes.length > 0 && (
          <div className="notice error" role="alert">
            <AlertCircle size={17} />
            <span>{uiText.studentIndex.someQuizzesCouldNotBeCheckedReopen}</span>
          </div>
        )}
        <div className="content-list">
          {quizzes.map((quiz) => (
            <article className="content-row student-row" key={quiz.id}>
              <div className="content-main">
                <span className="status-dot on" />
                <div>
                  <h3>{quiz.title}</h3>
                  <p>{quiz.quizTypeDisplay || uiText.studentIndex.canvasQuiz}</p>
                </div>
              </div>
              <span className="status-pill enabled">{uiText.studentIndex.safeExamBrowserRequired}</span>
              <SebLaunchButton
                grantUrl={quiz.configGrantUrl || quiz.configUrl}
                token={data.configGrantToken}
                label={uiText.studentIndex.launch}
                browserReturnUrl={data.browserReturnUrl}
                handoffPurpose="student-list"
              />
            </article>
          ))}
          {quizzes.length === 0 && (
            <EmptyState
              title={
                data.availabilityIncomplete === true
                  ? uiText.studentIndex.quizzesCouldNotBeChecked
                  : uiText.studentIndex.noQuizzesAvailable
              }
              message={
                data.availabilityIncomplete === true
                  ? uiText.studentIndex.reopenSafeOnlineExamInAMoment
                  : uiText.studentIndex.thereAreNoSafeOnlineExamQuizzes
              }
            />
          )}
        </div>
      </section>
      {showSetupCheck && (
        <SebSetupCheckDialog
          launchUrl={data.setupCheckLaunchUrl || data.setupCheckConfigUrl || "/seb/check/config.seb"}
          readinessUrl={data.sessionReadinessUrl || "/api/seb/session-readiness"}
          authToken={data.configGrantToken}
          browserReturnUrl={data.browserReturnUrl}
          onClose={() => setShowSetupCheck(false)}
          onCompleted={dismissReadinessBanner}
        />
      )}
    </main>
  );
}
