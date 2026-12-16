import { copy as uiText, interpolate } from "../../lib/messages.js";
import { AlertCircle, ArrowLeft, Calculator, Check, Lock, Shield, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { CourseSebDefaults } from "../../../shared/models.js";
import { errorMessage } from "../../lib/api.js";
import { useDialogInitialFocus, useEscapeToClose } from "../../hooks/dialog.js";
import { externalToolsValidationMessage } from "../exam-tools/index.js";
import { DefaultsEditor, useDefaultsDraft } from "./defaults.js";
import { coursePasswordValidationMessage } from "./settings-dialog.js";
import { InstructorSetupStep } from "../../types.js";

export function InstructorSetupWizard({
  courseName,
  defaults,
  securityReady,
  enabledAssessmentCount,
  required,
  onClose,
  onComplete
}: {
  courseName: string;
  defaults: CourseSebDefaults;
  securityReady: boolean;
  enabledAssessmentCount: number;
  required: boolean;
  onClose: () => void;
  onComplete: (defaults: CourseSebDefaults) => Promise<void>;
}) {
  useEscapeToClose(required ? undefined : onClose);
  const dialogRef = useRef<HTMLElement>(null);
  useDialogInitialFocus(dialogRef);
  const [step, setStep] = useState<InstructorSetupStep>("welcome");
  const [draft, setDraft] = useDefaultsDraft(defaults);
  const [startPasswordEnabled, setStartPasswordEnabled] = useState(
    () => !!draft.startPassword || draft.hasStartPassword === true
  );
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState("");
  const [showPasswordValidationErrors, setShowPasswordValidationErrors] = useState(false);
  const [showToolValidationErrors, setShowToolValidationErrors] = useState(false);
  const steps: Array<{ id: InstructorSetupStep; label: string }> = [
    { id: "welcome", label: uiText.instructorOnboarding.welcome },
    { id: "security", label: uiText.instructorOnboarding.exitPassword },
    { id: "tools", label: uiText.instructorOnboarding.examTools },
    { id: "enable", label: uiText.instructorOnboarding.firstAssessment }
  ];
  const stepIndex = steps.findIndex((candidate) => candidate.id === step);
  const previousStep = stepIndex > 0 ? steps[stepIndex - 1].id : null;
  const nextStep = stepIndex < steps.length - 1 ? steps[stepIndex + 1].id : null;
  const hasExistingExitSecurity = securityReady;

  useEffect(() => {
    setError("");
  }, [draft, startPasswordEnabled]);

  const validateStep = (candidate: InstructorSetupStep): boolean => {
    if (candidate === "security") {
      const passwordError = coursePasswordValidationMessage(draft, startPasswordEnabled, !hasExistingExitSecurity);
      setShowPasswordValidationErrors(!!passwordError);
      if (passwordError) {
        setError(uiText.instructorOnboarding.reviewTheHighlightedPasswordRequirementsBeforeContinuing);
        return false;
      }
    }
    if (candidate === "tools") {
      const toolError = externalToolsValidationMessage(draft.externalTools);
      setShowToolValidationErrors(!!toolError);
      if (toolError) {
        setError(
          interpolate(uiText.instructorOnboarding.reviewTheExamToolSettingsBeforeContinuing, { toolError: toolError })
        );
        return false;
      }
    }
    return true;
  };

  const advance = () => {
    if (!nextStep || !validateStep(step)) return;
    setError("");
    setStep(nextStep);
  };

  const finish = async () => {
    const passwordError = coursePasswordValidationMessage(draft, startPasswordEnabled, !hasExistingExitSecurity);
    const toolError = externalToolsValidationMessage(draft.externalTools);
    if (passwordError || toolError) {
      setShowPasswordValidationErrors(!!passwordError);
      setShowToolValidationErrors(!!toolError);
      setStep(passwordError ? "security" : toolError ? "tools" : "security");
      setError(
        passwordError
          ? uiText.instructorOnboarding.reviewTheHighlightedPasswordRequirementsBeforeFinishing
          : interpolate(uiText.instructorOnboarding.reviewTheExamToolSettingsToolError, { toolError: toolError })
      );
      return;
    }
    setFinishing(true);
    setError("");
    try {
      await onComplete(draft);
    } catch (completeError) {
      setError(errorMessage(completeError, uiText.instructorOnboarding.courseSetupCouldNotBeCompleted));
    } finally {
      setFinishing(false);
    }
  };

  const content = {
    welcome: {
      title: uiText.instructorOnboarding.letSGetYourCourseReady,
      description: uiText.instructorOnboarding.youWillSetOneRequiredExitPassword
    },
    security: {
      title: uiText.instructorOnboarding.setYourCourseExitPassword,
      description: uiText.instructorOnboarding.studentsNeedThisPasswordToLeaveA
    },
    tools: {
      title: uiText.instructorOnboarding.chooseCourseExamTools,
      description: uiText.instructorOnboarding.addTheApprovedToolsStudentsNeedDuring
    },
    enable: {
      title: uiText.instructorOnboarding.enableTheFirstAssessment,
      description:
        enabledAssessmentCount > 0
          ? interpolate(
              enabledAssessmentCount === 1
                ? uiText.instructorOnboarding.alreadyEnabledOne
                : uiText.instructorOnboarding.alreadyEnabledOther,
              { enabledAssessmentCount: enabledAssessmentCount }
            )
          : uiText.instructorOnboarding.finishThisGuideThenChooseAnAssessment
    }
  }[step];

  return (
    <div className="dialog-backdrop" role="presentation">
      <section
        ref={dialogRef}
        className="dialog instructor-setup-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="setup-wizard-title"
        tabIndex={-1}
      >
        <header className="dialog-header">
          <div>
            <span className="section-kicker">{uiText.instructorOnboarding.guidedCourseSetup}</span>
            <h2 id="setup-wizard-title">{uiText.instructorOnboarding.setUpSafeOnlineExam}</h2>
          </div>
          {!required && (
            <button
              className="icon-button"
              type="button"
              onClick={onClose}
              title={uiText.instructorOnboarding.closeSetup}
              aria-label={uiText.instructorOnboarding.closeSetup}
            >
              <X size={17} />
            </button>
          )}
        </header>
        <p className="setup-wizard-course">
          {required
            ? interpolate(uiText.instructorOnboarding.coursenameIsConnectedToCanvasCompleteThe, {
                courseName: courseName
              })
            : interpolate(uiText.instructorOnboarding.coursenameIsConnectedToCanvasReviewThese, {
                courseName: courseName
              })}
        </p>
        <ol className="setup-wizard-progress" aria-label={uiText.instructorOnboarding.courseSetupProgress}>
          {steps.map((candidate, index) => (
            <li className={clsx(index === stepIndex && "active", index < stepIndex && "complete")} key={candidate.id}>
              <button
                type="button"
                disabled={index > stepIndex}
                onClick={() => {
                  setError("");
                  setStep(candidate.id);
                }}
              >
                <span>{index < stepIndex ? <Check size={14} /> : index + 1}</span>
                {candidate.label}
              </button>
            </li>
          ))}
        </ol>
        <section className="setup-wizard-body" aria-live="polite">
          <span className="section-kicker">
            {uiText.instructorOnboarding.step}
            {stepIndex + 1}
            {uiText.instructorOnboarding.of}
            {steps.length}
          </span>
          <h3>{content.title}</h3>
          <p>{content.description}</p>
          {step === "welcome" && (
            <div className="setup-wizard-welcome" aria-label={uiText.instructorOnboarding.whatYouWillSetUp}>
              <div>
                <Shield size={18} />
                <span>
                  <strong>{uiText.instructorOnboarding.exitPassword}</strong>
                  <small>{uiText.instructorOnboarding.requiredBeforeAnAssessmentCanBeEnabled}</small>
                </span>
              </div>
              <div>
                <Calculator size={18} />
                <span>
                  <strong>{uiText.instructorOnboarding.examTools}</strong>
                  <small>{uiText.instructorOnboarding.optionalToolsStudentsCanUseDuringThe}</small>
                </span>
              </div>
            </div>
          )}
          {(step === "security" || step === "tools") && (
            <div className="setup-wizard-editor">
              <DefaultsEditor
                draft={draft}
                setDraft={setDraft}
                startPasswordEnabled={startPasswordEnabled}
                setStartPasswordEnabled={setStartPasswordEnabled}
                visibleSection={step === "security" ? "password" : "tools"}
                requireExitPassword={step === "security" && !hasExistingExitSecurity}
                showPasswordValidationErrors={showPasswordValidationErrors}
                showToolValidationErrors={showToolValidationErrors}
              />
            </div>
          )}
          <p className="setup-wizard-reassurance">{uiText.instructorOnboarding.youCanAlwaysChangeTheseLaterIn}</p>
        </section>
        <footer className="dialog-actions setup-wizard-actions">
          {!required && (
            <button className="button secondary" type="button" onClick={onClose}>
              {uiText.instructorOnboarding.finishLater}
            </button>
          )}
          {previousStep && (
            <button
              className="button secondary"
              type="button"
              onClick={() => {
                setError("");
                setStep(previousStep);
              }}
            >
              <ArrowLeft size={16} />
              {uiText.instructorOnboarding.back}
            </button>
          )}
          {step === "enable" ? (
            <button className="button primary" type="button" disabled={finishing} onClick={() => void finish()}>
              <Check size={16} />{" "}
              {finishing ? uiText.instructorOnboarding.saving : uiText.instructorOnboarding.saveAndFinish}
            </button>
          ) : nextStep ? (
            <button className="button primary" type="button" onClick={advance}>
              {step === "security" ? <Lock size={16} /> : <Check size={16} />}
              {uiText.instructorOnboarding.continue}
            </button>
          ) : null}
        </footer>
        {error && (
          <div className="notice error setup-validation-error" role="alert">
            <AlertCircle size={17} /> <span>{error}</span>
          </div>
        )}
      </section>
    </div>
  );
}
