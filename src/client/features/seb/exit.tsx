import { copy as uiText, interpolate } from "../../lib/messages.js";
import { Check, LogOut } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { MessagePage } from "../../components/feedback.js";

export function SebExitPage({ data }: { data: Record<string, any> }) {
  const quitUrl = typeof data.quitUrl === "string" ? data.quitUrl : "";
  return (
    <MessagePage
      icon={<Check />}
      title={uiText.sebExit.assessmentComplete}
      message={
        quitUrl
          ? uiText.sebExit.safeExamBrowserWillCloseThisSession
          : uiText.sebExit.returnToTheSubmittedAssessmentResultsPage
      }
      action={
        quitUrl ? (
          <AutoRedirectAction
            url={quitUrl}
            label={uiText.sebExit.quitSafeExamBrowser}
            icon={<LogOut size={16} />}
            seconds={2}
            linkId="sebQuitLink"
            statusLabel={uiText.sebExit.quittingAutomatically}
            doneLabel={uiText.sebExit.quittingNow}
          />
        ) : undefined
      }
    />
  );
}

function AutoRedirectAction({
  url,
  label,
  icon,
  seconds,
  linkId,
  statusLabel,
  doneLabel
}: {
  url?: string;
  label: string;
  icon: ReactNode;
  seconds: number;
  linkId?: string;
  statusLabel: string;
  doneLabel: string;
}) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (!url) return;
    const interval = window.setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);
    const timeout = window.setTimeout(() => {
      window.location.assign(url);
    }, seconds * 1000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [seconds, url]);

  return (
    <div className="countdown-action">
      <div className="countdown-status" aria-live="polite">
        <div className="countdown-row">
          <div>
            <strong>{statusLabel}</strong>
            <span>
              {remaining > 0 ? interpolate(uiText.sebExit.remainingSRemaining, { remaining: remaining }) : doneLabel}
            </span>
          </div>
          <a className="button primary countdown-button" id={linkId} href={url}>
            {icon} {label}
          </a>
        </div>
        <div className="countdown-track" aria-hidden="true">
          <span style={{ animationDuration: `${seconds}s` }} />
        </div>
      </div>
    </div>
  );
}

export function SebQuitPage({ data }: { data: Record<string, any> }) {
  return (
    <MessagePage
      icon={<LogOut />}
      title={uiText.sebExit.safeExamBrowserClosing}
      message={uiText.sebExit.safeExamBrowserShouldCloseThisSession}
      action={
        <a className="button primary" id="sebLegacyQuitLink" href={data.legacyQuitUrl || data.quitUrl}>
          {uiText.sebExit.quitAgain}
        </a>
      }
    />
  );
}
