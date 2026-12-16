import { copy as uiText, interpolate } from "./messages.js";
import { ClientRequestError, OnboardingRecovery } from "../types.js";

export function redirectForAuth(body: Record<string, any>): boolean {
  if (body.requiresAuth && body.authUrl) {
    window.location.href = body.authUrl;
    return true;
  }
  return false;
}

export function actionHeaders(authToken?: string): HeadersInit {
  return authToken ? { "x-auth-token": authToken } : {};
}

export function safeSameOriginNavigationTarget(value: unknown, fallback: string): string {
  if (typeof value !== "string") {
    return fallback;
  }
  try {
    const url = new URL(value, window.location.origin);
    return url.origin === window.location.origin && !url.pathname.startsWith("//")
      ? `${url.pathname}${url.search}${url.hash}`
      : fallback;
  } catch {
    return fallback;
  }
}

export async function persistStudentReadinessPromptDismissal(authToken?: string): Promise<void> {
  const body = await requestJson("/api/seb/session-readiness/dismiss", {
    method: "POST",
    headers: actionHeaders(authToken)
  });
  if (!body.success) {
    throw clientRequestError(
      typeof body.error_code === "string" ? body.error_code : undefined,
      undefined,
      apiErrorDetail(body.message)
    );
  }
}

export async function requestJson(url: string, init?: RequestInit): Promise<Record<string, any>> {
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch {
    throw clientRequestError("NETWORK_ERROR", 0);
  }
  const contentType = response.headers.get("content-type") || "";
  let body: Record<string, any> = {};
  if (contentType.includes("application/json")) {
    try {
      body = (await response.json()) as Record<string, any>;
    } catch {
      body = {};
    }
  }
  if (!response.ok) {
    throw clientRequestError(
      typeof body.error_code === "string" ? body.error_code : undefined,
      response.status,
      response.status < 500 ? apiErrorDetail(body.message) : undefined
    );
  }
  return body;
}

export function errorMessage(error: unknown, fallback: string): string {
  const candidate = error as ClientRequestError | undefined;
  return safeErrorMessage(candidate?.code, candidate?.status, fallback, candidate?.detail);
}

export function apiMessage(body: Record<string, any>, fallback: string): string {
  return safeErrorMessage(
    typeof body.error_code === "string" ? body.error_code : undefined,
    undefined,
    fallback,
    apiErrorDetail(body.message)
  );
}

export function clientRequestError(code?: string, status?: number, detail?: string): ClientRequestError {
  const error = new Error(uiText.libApi.safeOnlineExamRequestFailed) as ClientRequestError;
  error.code = code;
  error.status = status;
  error.detail = detail;
  error.userFacing = true;
  return error;
}

export function apiErrorDetail(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.replace(/\s+/gu, " ").trim().slice(0, 500);
  return normalized && !/^internal server error$/iu.test(normalized) ? normalized : undefined;
}

function safeErrorMessage(
  code: string | undefined,
  status: number | undefined,
  fallback: string,
  detail?: string
): string {
  switch (code) {
    case "CANVAS_AUTHORIZATION_REQUIRED":
      return uiText.libApi.canvasNeedsToBeReconnectedBeforeThis;
    case "CANVAS_PERMISSION_DENIED":
      return uiText.libApi.canvasBlockedThisActionBecauseTheIntegration;
    case "CANVAS_SESSION_AUTHORIZATION_REQUIRED":
      return uiText.libApi.yourCanvasConnectionHasExpiredReconnectCanvas;
    case "CANVAS_SESSION_READINESS_FAILED":
      return uiText.libApi.canvasCouldNotConfirmThisConnectionRight;
    case "ASSESSMENT_NOT_AVAILABLE":
      return uiText.libApi.canvasIsNotCurrentlyMakingThisAssessment;
    case "CANVAS_AVAILABILITY_UNVERIFIED":
      return uiText.libApi.canvasAvailabilityCouldNotBeVerifiedRight;
    case "INVALID_SEB_CONFIG_PROOF":
    case "SEB_CONFIGURATION_UNAVAILABLE":
      return uiText.libApi.thisSafeOnlineExamConfigurationIsNo;
    case "ASSESSMENT_NOT_FOUND":
    case "ASSESSMENT_SETTING_NOT_FOUND":
      return uiText.libApi.thatAssessmentIsNoLongerAvailableRefresh;
    case "SEB_NOT_ENABLED":
      return uiText.libApi.safeOnlineExamIsNotEnabledFor;
    case "INVALID_SEB_URL_POLICY":
    case "INVALID_SEB_DOMAIN_POLICY":
    case "INVALID_SEB_TOOL_SELECTION":
      return detail || uiText.libApi.oneOrMoreWebsitePermissionsCannotBe;
    case "INVALID_SEB_TOOL_POLICY":
      return detail || uiText.libApi.weCouldNotSaveAToolBecause;
    case "SEB_PASSWORD_POLICY_VIOLATION":
      return detail || uiText.libApi.theNewPasswordDoesNotMeetEvery;
    case "SEB_PASSWORD_REUSE":
      return detail || uiText.libApi.startAndExitPasswordsMustBeDifferent;
    case "SEB_QUIT_PASSWORD_REQUIRED":
      return uiText.libApi.setAValidCourseOrQuizExit;
    case "SEB_QUIT_PASSWORD_WEAK":
      return detail || uiText.libApi.theSavedExitPasswordNoLongerMeets;
    case "COURSE_TOOL_LIMIT":
      return detail || uiText.libApi.thisCourseAlreadyHas16ExamTools;
    case "COURSE_TOOL_COPY_LIMIT":
      return uiText.libApi.chooseNoMoreThan100CoursesAt;
    case "COURSE_TOOL_COPY_TARGETS_REQUIRED":
      return uiText.libApi.chooseAtLeastOneInstructorCourseBefore;
    case "COURSE_TOOL_COPY_SOURCE_SELECTED":
      return uiText.libApi.theCurrentCourseAlreadyHasThisTool;
    case "COURSE_TOOL_COPY_TARGET_DENIED":
      return uiText.libApi.canvasCouldNoLongerConfirmYourInstructor;
    case "COURSE_TOOL_COPY_NOT_ALLOWED":
      return "School-managed exam tools cannot be duplicated from course settings.";
    case "COURSE_TOOL_NOT_FOUND":
      return uiText.libApi.thisExamToolIsNoLongerSaved;
    case "COURSE_RESET_IN_PROGRESS":
      return uiText.libApi.courseReset;
    case "COURSE_UPDATE_IN_PROGRESS":
    case "ASSESSMENT_UPDATE_IN_PROGRESS":
      return detail || uiText.libApi.anotherCourseUpdateIsStillInProgress;
    case "COURSE_UPDATE_VERIFY_REQUIRED":
      return detail || uiText.libApi.theCourseUpdateCouldNotBeConfirmed;
    case "ADMIN_COURSE_RESET_CONFIRMATION_REQUIRED":
      return uiText.libApi.enterTheCanvasCourseIDExactlyAs;
    case "ADMIN_COURSE_RESET_CANVAS_FAILED":
      return detail || uiText.libApi.canvasCouldNotDisableEveryAssessmentCourse;
    case "ADMIN_COURSE_RESET_ASSESSMENT_BUSY":
      return detail || uiText.libApi.anAssessmentUpdateIsStillInProgress;
    case "ADMIN_COURSE_RESET_VERIFY_REQUIRED":
      return detail || uiText.libApi.theResetCouldNotBeConfirmedIt;
    case "NETWORK_ERROR":
      return uiText.libApi.weCouldNotReachTheSafeOnline;
    default:
      break;
  }
  if (detail && status === undefined) {
    return detail;
  }
  if (status === 401 || status === 403) {
    return uiText.libApi.yourCanvasSessionCannotCompleteThisAction;
  }
  if (status === 404) {
    return uiText.libApi.theRequestedItemIsNoLongerAvailable;
  }
  if (detail && status && status >= 400 && status < 500) {
    return detail;
  }
  if (status === 409 || status === 422) {
    return uiText.libApi.thisChangeCouldNotBeAppliedBecause;
  }
  if (status === 429) {
    return uiText.libApi.tooManyRequestsWereMadeInA;
  }
  if (status && status >= 500) {
    return uiText.libApi.theSafeOnlineExamServiceCouldNot;
  }
  return interpolate(uiText.libApi.valueCheckYourConnectionAndTryAgain, { value: fallback.replace(/\.$/u, "") });
}

export function onboardingRecovery(value: unknown, audience: "instructor" | "student"): OnboardingRecovery | null {
  const candidate = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const code =
    typeof candidate.code === "string"
      ? candidate.code
      : typeof candidate.error_code === "string"
        ? candidate.error_code
        : "";
  const authUrl = typeof candidate.authUrl === "string" ? candidate.authUrl : "";
  if (candidate.requiresAuth === true || code === "CANVAS_AUTHORIZATION_REQUIRED") {
    return {
      message: uiText.libApi.canvasNeedsToBeReconnectedBeforeThisCourseCanBeUpdated,
      actionLabel: uiText.libApi.reconnectCanvas,
      actionUrl: authUrl || "/api/oauth2reauthorize"
    };
  }
  if (code === "CANVAS_PERMISSION_DENIED") {
    return {
      message: uiText.libApi.canvasAcceptedYourConnectionButBlockedThis,
      actionLabel: uiText.libApi.openSetupGuide,
      actionUrl: "/setup/guide"
    };
  }
  if (code === "CANVAS_SESSION_AUTHORIZATION_REQUIRED") {
    return audience === "student"
      ? {
          message: uiText.libApi.yourCanvasConnectionNeedsToBeRenewed,
          actionLabel: uiText.libApi.reconnectCanvas,
          actionUrl: "/api/student-session-authorize"
        }
      : null;
  }
  if (code === "CANVAS_SESSION_READINESS_FAILED") {
    return {
      message: uiText.libApi.canvasCouldNotVerifyTheConnectionRight
    };
  }
  if (code === "ASSESSMENT_NOT_AVAILABLE") {
    return {
      message: uiText.libApi.canvasIsNotCurrentlyMakingThisAssessment
    };
  }
  if (code === "CANVAS_AVAILABILITY_UNVERIFIED") {
    return { message: uiText.libApi.canvasAvailabilityCouldNotBeVerifiedWait };
  }
  if (code === "INVALID_SEB_CONFIG_PROOF" || code === "SEB_CONFIGURATION_UNAVAILABLE") {
    return {
      message: uiText.libApi.thisSafeOnlineExamConfigurationIsNo
    };
  }
  return null;
}
