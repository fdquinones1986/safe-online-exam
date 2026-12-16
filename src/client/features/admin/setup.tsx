import { copy as uiText, interpolate } from "../../lib/messages.js";
import { BookOpen, Check, ExternalLink } from "lucide-react";
import { BrandMark } from "../../components/brand-mark.js";

export function ServiceStatusPage({ data }: { data: Record<string, any> }) {
  const commit = typeof data.sourceCommitSha === "string" ? data.sourceCommitSha : "";
  const diff = typeof data.sourceDiffSha === "string" ? data.sourceDiffSha : "";
  return (
    <main className="app-shell service-shell">
      <header className="topbar">
        <div className="topbar-title">
          <BrandMark />
          <div>
            <h1>{uiText.adminSetup.safeOnlineExam}</h1>
            <p>{uiText.adminSetup.canvasAssessmentSecurityService}</p>
          </div>
        </div>
        <div className="stat-pill active">
          <span>{uiText.adminSetup.status}</span>
          <strong>{uiText.adminSetup.up}</strong>
        </div>
      </header>
      <section className="work-surface service-status-panel">
        <div className="service-status-main">
          <div className="message-icon">
            <Check size={22} />
          </div>
          <span className="section-kicker">{uiText.adminSetup.serviceStatus}</span>
          <h2>{uiText.adminSetup.safeOnlineExamIsRunning}</h2>
          <p>{uiText.adminSetup.launchFromCanvasToManageAssessmentsOr}</p>
        </div>
        {data.enabled === true && (
          <aside className="testbed-status" aria-label={uiText.adminSetup.developmentTestbedBuild}>
            <span className="section-kicker">{uiText.adminSetup.developmentTestbed}</span>
            <dl>
              <div>
                <dt>{uiText.adminSetup.commit}</dt>
                <dd title={commit}>{commit ? commit.slice(0, 12) : uiText.adminSetup.unknown}</dd>
              </div>
              <div>
                <dt>{uiText.adminSetup.source}</dt>
                <dd>
                  {data.sourceWorktreeState === "dirty"
                    ? interpolate(uiText.adminSetup.workingTreeValue, { value: diff.slice(0, 12) })
                    : data.sourceRef}
                </dd>
              </div>
              <div>
                <dt>{uiText.adminSetup.revision}</dt>
                <dd>{data.revision || uiText.adminSetup.pending}</dd>
              </div>
              <div>
                <dt>{uiText.adminSetup.diagnostics}</dt>
                <dd>
                  {data.diagnostics?.detectorTracing === true
                    ? uiText.adminSetup.detectorTracingOn
                    : uiText.adminSetup.off}
                </dd>
              </div>
            </dl>
          </aside>
        )}
      </section>
    </main>
  );
}

export function AdminSetupPage({ data }: { data: Record<string, any> }) {
  const detailed = data.detailed === true;
  const checks = [
    [uiText.adminSetup.health, data.healthUrl],
    [uiText.adminSetup.ltiConfiguration, data.ltiConfigUrl],
    [uiText.adminSetup.publicSigningKeys, data.jwksUrl],
    [uiText.adminSetup.canvasDetectorScript, data.detectorUrl]
  ].filter((entry): entry is [string, string] => typeof entry[1] === "string");

  return (
    <main className="app-shell service-shell setup-center">
      <header className="topbar">
        <div className="topbar-title">
          <BrandMark />
          <div>
            <h1>{uiText.adminSetup.safeOnlineExamSetup}</h1>
            <p>{uiText.adminSetup.aRoleByRoleRolloutGuideFor}</p>
          </div>
        </div>
        <a className="button secondary" href={detailed ? "/setup" : "/setup/guide"}>
          <BookOpen size={16} /> {detailed ? uiText.adminSetup.setupOverview : uiText.adminSetup.detailedGuide}
        </a>
      </header>

      <section className="onboarding-card admin-intro" aria-labelledby="setup-start-title">
        <div>
          <span className="section-kicker">{uiText.adminSetup.startHere}</span>
          <h2 id="setup-start-title">{uiText.adminSetup.eachRoleCompletesADifferentPartOf}</h2>
          <p>{uiText.adminSetup.theseChecksConfirmThisServiceIsReachable}</p>
        </div>
        <div className="setup-link-list">
          {checks.map(([label, href]) => (
            <a className="button secondary compact" href={href} target="_blank" rel="noreferrer" key={label}>
              <ExternalLink size={15} /> {label}
            </a>
          ))}
        </div>
      </section>

      <section className="setup-role-grid" aria-label={uiText.adminSetup.setupResponsibilities}>
        <article className="work-surface setup-role-card">
          <span className="section-kicker">{uiText.adminSetup.role}</span>
          <h2>{uiText.adminSetup.canvasAdministrator}</h2>
          <strong>{uiText.adminSetup.installAndVerify}</strong>
          <p>{uiText.adminSetup.createTheAPIAndLTIDeveloperKeys}</p>
          <strong>{uiText.adminSetup.requiredAdministratorScopes}</strong>
          <code>{uiText.adminSetup.accountsAccountCoursesPermissionsAndCourseDetails}</code>
          <strong>{uiText.adminSetup.requiredStudentScope}</strong>
          <code>url:GET|/api/v1/login/session_token</code>
        </article>
        <article className="work-surface setup-role-card">
          <span className="section-kicker">{uiText.adminSetup.role}</span>
          <h2>{uiText.adminSetup.instructor}</h2>
          <strong>{uiText.adminSetup.prepareEachCourse}</strong>
          <p>{uiText.adminSetup.launchTheCourseToolConnectCanvasSet}</p>
        </article>
        <article className="work-surface setup-role-card">
          <span className="section-kicker">{uiText.adminSetup.role}</span>
          <h2>{uiText.adminSetup.student}</h2>
          <strong>{uiText.adminSetup.connectAndCheck}</strong>
          <p>{uiText.adminSetup.connectCanvasOnceFromCourseNavigationThe}</p>
        </article>
      </section>

      {detailed && (
        <section className="work-surface setup-guide-detail">
          <h2>{uiText.adminSetup.detailedRolloutOrder}</h2>
          <ol>
            <li>{uiText.adminSetup.deployTheServiceAndOpenEachPublic}</li>
            <li>
              {uiText.adminSetup.createTheCanvasAPIDeveloperKeyWith}
              <code>{data.toolUrl}/api/oauth2callback</code>.
            </li>
            <li>{uiText.adminSetup.createOrRefreshTheLTI13}</li>
            <li>{uiText.adminSetup.openTheAdministratorDashboardCompleteItsSeparate}</li>
            <li>{uiText.adminSetup.loadTheDetectorScriptThroughTheActive}</li>
          </ol>
        </section>
      )}
    </main>
  );
}
