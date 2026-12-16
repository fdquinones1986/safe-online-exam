import { copy as uiText } from "../../lib/messages.js";
import { AlertCircle, ArrowLeft, Check, KeyRound } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { safeSameOriginNavigationTarget } from "../../lib/api.js";
import { MessagePage } from "../../components/feedback.js";
import { OnboardingContext } from "../../types.js";

export function AuthorizationPage({ data }: { data: Record<string, any> }) {
  const authUrl = safeSameOriginNavigationTarget(data.authUrl, "/api/oauth2authorize");
  const onConnected = useCallback(() => {
    window.location.replace("/lti/launch?connected=1");
  }, []);

  return (
    <MessagePage
      icon={<KeyRound />}
      title={uiText.sebAuthorization.connectCanvas}
      message={data.message || uiText.sebAuthorization.authorizeCanvasAccessSoThisToolCan}
      action={
        <CanvasAuthorizationAction
          authUrl={authUrl}
          windowName="seb_canvas_authorization"
          connectedMessageType={CANVAS_OAUTH_CONNECTED_MESSAGE}
          onConnected={onConnected}
        />
      }
    />
  );
}

const CANVAS_OAUTH_CONNECTED_MESSAGE = "seb-canvas-oauth-connected";

const STUDENT_SESSION_CONNECTED_MESSAGE = "seb-canvas-session-connected";

const OAUTH_POPUP_ACKNOWLEDGEMENT_SUFFIX = ":acknowledged";

const OAUTH_POPUP_ACKNOWLEDGEMENT_TIMEOUT_MS = 1000;

const OAUTH_POPUP_NAVIGATION_DELAY_MS = 100;

function oauthPopupAcknowledgementType(messageType: string): string {
  return `${messageType}${OAUTH_POPUP_ACKNOWLEDGEMENT_SUFFIX}`;
}

export function StudentSessionAuthorizationPage({ data }: { data: Record<string, any> }) {
  const authUrl = safeSameOriginNavigationTarget(data.authUrl, "/api/student-session-authorize");
  const onConnected = useCallback((payload: Record<string, unknown>) => {
    window.location.replace(safeSameOriginNavigationTarget(payload.returnUrl, "/lti/launch?connected=1"));
  }, []);

  return (
    <MessagePage
      icon={<KeyRound />}
      title={uiText.sebAuthorization.connectCanvas}
      message={
        (data.onboarding as OnboardingContext | undefined)?.resumeAssessment
          ? uiText.sebAuthorization.connectCanvasOnceThenReturnToThe
          : uiText.sebAuthorization.connectCanvasOnceToOpenSafeOnline
      }
      action={
        <CanvasAuthorizationAction
          authUrl={authUrl}
          windowName="seb_canvas_session_authorization"
          connectedMessageType={STUDENT_SESSION_CONNECTED_MESSAGE}
          onConnected={onConnected}
        />
      }
    />
  );
}

function CanvasAuthorizationAction({
  authUrl,
  windowName,
  connectedMessageType,
  onConnected
}: {
  authUrl: string;
  windowName: string;
  connectedMessageType: string;
  onConnected: (payload: Record<string, unknown>) => void;
}) {
  const [connecting, setConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState("");
  const popupRef = useRef<Window | null>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent<unknown>) => {
      if (
        event.origin !== window.location.origin ||
        event.source !== popupRef.current ||
        !event.data ||
        typeof event.data !== "object" ||
        (event.data as { type?: unknown }).type !== connectedMessageType
      ) {
        return;
      }
      const payload = event.data as Record<string, unknown>;
      const popup = popupRef.current;
      popupRef.current = null;
      setConnecting(false);
      popup?.postMessage({ type: oauthPopupAcknowledgementType(connectedMessageType) }, window.location.origin);
      window.setTimeout(() => onConnected(payload), OAUTH_POPUP_NAVIGATION_DELAY_MS);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [connectedMessageType, onConnected]);

  useEffect(() => {
    if (!connecting) return;
    const timer = window.setInterval(() => {
      if (popupRef.current?.closed) {
        popupRef.current = null;
        setConnecting(false);
        setConnectionError(uiText.sebAuthorization.theCanvasConnectionWindowWasClosedBefore);
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, [connecting]);

  const connect = () => {
    setConnectionError("");
    const popup = window.open(authUrl, windowName, "popup,width=560,height=720");
    if (!popup) {
      window.location.assign(authUrl);
      return;
    }
    popupRef.current = popup;
    popup.focus();
    setConnecting(true);
  };

  return (
    <div className="canvas-action-stack">
      <button className="button primary" type="button" disabled={connecting} onClick={connect}>
        <KeyRound size={16} /> {connecting ? uiText.sebAuthorization.connecting : uiText.sebAuthorization.connectCanvas}
      </button>
      {connectionError && (
        <span className="field-error" role="alert">
          {connectionError}
        </span>
      )}
    </div>
  );
}

function beginOAuthPopupCompletion({
  messageType,
  payload,
  onFallback
}: {
  messageType: string;
  payload: Record<string, unknown>;
  onFallback: () => void;
}): () => void {
  const opener = window.opener;
  if (!opener || opener.closed) {
    onFallback();
    return () => undefined;
  }

  const onMessage = (event: MessageEvent<unknown>) => {
    if (
      event.origin !== window.location.origin ||
      event.source !== opener ||
      !event.data ||
      typeof event.data !== "object" ||
      (event.data as { type?: unknown }).type !== oauthPopupAcknowledgementType(messageType)
    ) {
      return;
    }
    cleanup();
    window.close();
  };
  const cleanup = () => {
    window.removeEventListener("message", onMessage);
    window.clearTimeout(fallbackTimer);
  };

  window.addEventListener("message", onMessage);
  opener.postMessage({ type: messageType, ...payload }, window.location.origin);
  const fallbackTimer = window.setTimeout(() => {
    cleanup();
    onFallback();
  }, OAUTH_POPUP_ACKNOWLEDGEMENT_TIMEOUT_MS);
  return cleanup;
}

export function StudentSessionConnectedPage({ data }: { data: Record<string, any> }) {
  const returnUrl = safeSameOriginNavigationTarget(data.returnUrl, "/lti/launch");

  useEffect(() => {
    return beginOAuthPopupCompletion({
      messageType: STUDENT_SESSION_CONNECTED_MESSAGE,
      payload: { returnUrl },
      onFallback: () => window.location.replace(returnUrl)
    });
  }, [returnUrl]);

  return (
    <MessagePage
      icon={<Check />}
      title={uiText.sebAuthorization.canvasConnected}
      message={uiText.sebAuthorization.returningToSafeOnlineExam}
    />
  );
}

export function CanvasOAuthConnectedPage({ data }: { data: Record<string, any> }) {
  const canvasReturnUrl = typeof data.canvasReturnUrl === "string" ? data.canvasReturnUrl : "";
  const [showFallback, setShowFallback] = useState(() => !window.opener || window.opener.closed);

  useEffect(() => {
    return beginOAuthPopupCompletion({
      messageType: CANVAS_OAUTH_CONNECTED_MESSAGE,
      payload: {},
      onFallback: () => setShowFallback(true)
    });
  }, []);

  if (!showFallback) {
    return (
      <MessagePage
        icon={<Check />}
        title={uiText.sebAuthorization.canvasConnected}
        message={uiText.sebAuthorization.returningToSafeOnlineExam}
      />
    );
  }

  return (
    <MessagePage
      icon={<Check />}
      title={uiText.sebAuthorization.canvasConnected}
      message={uiText.sebAuthorization.yourCanvasConnectionIsReadyReturnTo}
      action={
        canvasReturnUrl ? (
          <a className="button primary" href={canvasReturnUrl} target="_top" rel="noreferrer">
            <ArrowLeft size={16} />
            {uiText.sebAuthorization.returnToCanvas}
          </a>
        ) : undefined
      }
    />
  );
}

export function OAuthErrorPage({ data: _data }: { data: Record<string, any> }) {
  return (
    <MessagePage
      icon={<AlertCircle />}
      title={uiText.sebAuthorization.canvasConnectionWasNotCompleted}
      message={uiText.sebAuthorization.canvasDidNotAuthorizeThisConnectionReturn}
      action={
        <a className="button primary" href="/lti/launch">
          <ArrowLeft size={16} />
          {uiText.sebAuthorization.returnToCanvasTool}
        </a>
      }
    />
  );
}
