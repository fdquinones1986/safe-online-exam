import type { en } from "./en.js";

export const esEC = {
  app: {
    loadingSafeOnlineExam: "Cargando Safe Online Exam"
  },
  componentsFeedback: {
    dismissGuidance: "Cerrar instrucciones",
    dismissNotification: "Cerrar notificación"
  },
  adminDashboard: {
    theSchoolDashboardCouldNotBeLoaded: "No se pudo cargar el panel institucional.",
    moreCoursesCouldNotBeLoaded: "No se pudieron cargar más cursos.",
    theCourseDetailsCouldNotBeLoaded: "No se pudieron cargar los detalles del curso.",
    operationalTermUpdatedForAllAdministrators: "Se actualizó el período académico para todos los administradores.",
    theOperationalTermCouldNotBeUpdated: "No se pudo actualizar el período académico.",
    theAdministratorActionCouldNotBeCompleted: "No se pudo completar la acción del administrador.",
    noPasswordsAreCurrentlyConfiguredHere: "Aquí aún no hay contraseñas configuradas.",
    passwordsCouldNotBeRevealed: "No se pudieron mostrar las contraseñas.",
    rotateThisCourseExitPasswordExistingDownloaded:
      "¿Cambiar la contraseña de salida de este curso? Los archivos de configuración de Safe Online Exam ya descargados dejarán de contener la contraseña vigente.",
    courseExitPasswordRotatedAndShownFor:
      "Se cambió la contraseña de salida del curso. Estará visible durante 30 segundos.",
    theCourseExitPasswordCouldNotBe: "No se pudo cambiar la contraseña de salida del curso.",
    schoolToolPresetUpdated: "Se actualizó la plantilla de herramienta institucional.",
    schoolToolPresetCreated: "Se creó la plantilla de herramienta institucional.",
    schoolToolPresetDeleted: "Se eliminó la plantilla de herramienta institucional.",
    theSchoolToolPresetCouldNotBe: "No se pudo eliminar la plantilla de herramienta institucional.",
    theFailedCourseUpdatesWereRetried: "Se reintentaron las actualizaciones de cursos que fallaron.",
    someCourseUpdatesStillNeedAttention: "Algunas actualizaciones de cursos aún requieren atención.",
    courses: "Cursos",
    manageConfiguredCoursesAndAssessments: "Gestionar cursos y evaluaciones configurados",
    institutionSettings: "Configuración institucional",
    manageApprovedExamTools: "Gestionar herramientas de evaluación aprobadas",
    safeOnlineExamAdmin: "Administración de Safe Online Exam",
    canvasAccountValue: "Cuenta de Canvas {value}",
    assessments: "Evaluaciones",
    safeOnlineExamActive: "Safe Online Exam activo",
    refreshDashboard: "Actualizar panel",
    administratorWorkspace: "Panel de administración",
    theSelectedCanvasCoursesAreNowConnected: "Se conectaron los cursos seleccionados de Canvas.",
    theExamToolRolloutCompleted: "Se completó la distribución de la herramienta de evaluación.",
    loadingAdministratorControls: "Cargando controles de administración",
    loadingControlsInline: " Cargando controles de administración…",
    canvasAccessCode: "Código de acceso de Canvas",
    startPassword: "Contraseña de inicio",
    exitPassword: "Contraseña de salida",
    theCourseResetCouldNotBeConfirmed:
      "No se pudo confirmar el restablecimiento del curso. Actualice el curso y verifique los códigos de acceso de las evaluaciones en Canvas antes de volver a intentarlo",
    administratorOnlyReset: "Restablecimiento exclusivo para administradores",
    reset: "Restablecer ",
    closeCourseReset: "Cerrar el restablecimiento del curso",
    thisRebuildsTheSafeOnlineExamSetup: "Se volverá a configurar Safe Online Exam para este curso.",
    theResetCompletesInThisOrder: "El restablecimiento sigue este orden:",
    removeSafeOnlineExamAccessCodesFrom:
      "Quitar los códigos de acceso de Safe Online Exam de todos los cuestionarios clásicos y nuevos vigentes en Canvas.",
    deleteTheLocalCoursePolicyAssessmentSettings:
      "Eliminar la política local del curso, la configuración de las evaluaciones, los permisos de acceso pendientes y las asignaciones de herramientas institucionales.",
    showTheGuidedSetupTheNextTime: "Mostrar la configuración guiada la próxima vez que un docente abra este curso.",
    canvasAuthorizationAndTheAdministratorConnectionStay:
      "Se mantienen la autorización de Canvas y la conexión del administrador. Si Canvas no puede desactivar todas las evaluaciones, se conservarán los registros locales.",
    enterCourseID: "Ingrese el ID del curso ",
    toConfirm: " para confirmar",
    cancel: "Cancelar",
    disablingQuizzesAndResetting: "Desactivando cuestionarios y restableciendo…",
    disableQuizzesAndResetCourse: "Desactivar cuestionarios y restablecer curso",
    loadingSafeOnlineExamAdministration: "Cargando la administración de Safe Online Exam…",
    resetOne: "Se desactivó {value} evaluación de Canvas. {name} se abrirá como curso nuevo de Safe Online Exam.",
    resetOther:
      "Se desactivaron {value} evaluaciones de Canvas. {name} se abrirá como curso nuevo de Safe Online Exam.",
    rolloutFailureOne:
      "No se pudo actualizar {failed} curso. Reintente la distribución desde la tarjeta de la herramienta.",
    rolloutFailureOther:
      "No se pudieron actualizar {failed} cursos. Reintente la distribución desde la tarjeta de la herramienta.",
    deletePresetOne: "¿Eliminar «{name}»? Se quitará de {assignedCourseCount} curso asignado.",
    deletePresetOther: "¿Eliminar «{name}»? Se quitará de {assignedCourseCount} cursos asignados."
  },
  adminDialogs: {
    connectionFailure: "no se pudo conectar",
    activeCanvasCoursesCouldNotBeLoaded: "No se pudieron cargar los cursos activos de Canvas.",
    courseCourseIdValue: "Curso {courseId}: {value}",
    theSelectedCoursesCouldNotBeConnected: "No se pudieron conectar los cursos seleccionados.",
    courseConnections: "Conexiones de cursos",
    connectCanvasCourses: "Conectar cursos de Canvas",
    close: "Cerrar",
    term: "Período académico",
    allNonCompletedTerms: "Todos los períodos sin finalizar",
    searchActiveCourses: "Buscar cursos activos",
    nameCodeTeacherSISIDOrCanvas: "Nombre, código, docente, ID del SIS o de Canvas",
    includeUnpublishedCourseShells: "Incluir cursos aún sin publicar",
    courseId: "Curso {id}",
    noTerm: "Sin período",
    connected: "Conectado",
    loadingCourses: " Cargando cursos…",
    noActiveCoursesMatchTheseFilters: "Ningún curso activo coincide con estos filtros.",
    loadMore: " Cargar más",
    connectByURLOrID: "Conectar por URL o ID",
    pasteOneOrMoreCanvasCourseURLs:
      "Pegue una o varias URL o ID de cursos de Canvas separados por espacios o saltos de línea.",
    connectEnteredCourses: "Conectar cursos ingresados",
    cancel: "Cancelar",
    connecting: "Conectando…",
    connectSelectedSize: "Conectar seleccionados ({size})",
    connectedCoursesCouldNotBeLoaded: "No se pudieron cargar los cursos conectados.",
    theCourseRolloutCouldNotBeCompleted: "No se pudo completar la distribución en los cursos.",
    institutionExamTool: "Herramienta institucional de evaluación",
    assign: "Asignar ",
    assignAction: "Asignar",
    remove: "Quitar",
    filterConnectedCourses: "Filtrar cursos conectados",
    currentlyAssigned: "Asignados actualmente",
    assignToAllConnectedCourses: "Asignar a todos los cursos conectados",
    removeFromAllConnectedCourses: "Quitar de todos los cursos conectados",
    applying: "Aplicando…",
    fixThisToolBeforeSavingToolError: "Corrija esta herramienta antes de guardar: {toolError}",
    theSchoolToolPresetCouldNotBe: "No se pudo guardar la plantilla de herramienta institucional.",
    schoolExamTool: "Herramienta institucional de evaluación",
    editName: "Editar {name}",
    createToolPreset: "Crear plantilla de herramienta",
    closeToolPreset: "Cerrar plantilla de herramienta",
    startFromAnApprovedTemplate: "Usar una plantilla aprobada",
    youtubeVideo: "Video de YouTube",
    youtubeOption: " Video de YouTube",
    presetName: "Nombre de la plantilla",
    youtubeVideoLink: "Enlace del video de YouTube",
    startPage: "Página de inicio",
    pasteAYouTubeLink: "Pegue un enlace de YouTube",
    pasteAWatchShareShortsOrEmbed:
      "Pegue un enlace de reproducción, de uso compartido, de Shorts o de inserción. Los estudiantes solo tendrán acceso al reproductor. El inicio de sesión y la navegación en YouTube seguirán bloqueados.",
    thisIsThePageStudentsOpenIt: "Esta es la página que abren los estudiantes. Siempre se permite tal como se ingresa.",
    teacherFacingDescription: "Descripción para el docente",
    approvedGraphingCalculator: "Calculadora gráfica aprobada",
    extraPagesStudentsCanUse: "Páginas adicionales para estudiantes",
    addAPageFileOrWebsiteOnly:
      "Agregue una página, un archivo o un sitio web solo si la herramienta lo necesita después de abrirse.",
    addLocation: " Agregar ubicación",
    videoPlayer: "Reproductor de video",
    addASecureHttpsAddress: "Agregue una dirección segura con https://",
    onlyThisPublicVideoAndThePlayer:
      "Solo estarán disponibles este video público y los recursos que requiere el reproductor.",
    saving: "Guardando…",
    savePreset: "Guardar plantilla",
    selectionAssign: "Asignar seleccionados ({size})",
    selectionRemove: "Quitar seleccionados ({size})"
  },
  adminSecretPanel: {
    noPasswordsConfigured: "Sin contraseñas configuradas.",
    expiresIn: "Se ocultará automáticamente en {seconds} s"
  },
  adminSetup: {
    safeOnlineExam: "Safe Online Exam",
    canvasAssessmentSecurityService: "Servicio de seguridad para evaluaciones de Canvas",
    status: "Estado",
    up: "ACTIVO",
    serviceStatus: "Estado del servicio",
    safeOnlineExamIsRunning: "Safe Online Exam está en funcionamiento",
    launchFromCanvasToManageAssessmentsOr:
      "Abra la herramienta desde Canvas para gestionar evaluaciones o abrir evaluaciones seguras.",
    developmentTestbedBuild: "Compilación del entorno de pruebas de desarrollo",
    developmentTestbed: "Entorno de pruebas de desarrollo",
    commit: "Commit",
    unknown: "Desconocido",
    source: "Origen",
    workingTreeValue: "árbol de trabajo {value}",
    revision: "Revisión",
    pending: "Pendiente",
    diagnostics: "Diagnóstico",
    detectorTracingOn: "Seguimiento del detector activo",
    off: "Desactivado",
    health: "Estado del sistema",
    ltiConfiguration: "Configuración LTI",
    publicSigningKeys: "Claves públicas de firma",
    canvasDetectorScript: "Script del detector de Canvas",
    safeOnlineExamSetup: "Configuración de Safe Online Exam",
    aRoleByRoleRolloutGuideFor: "Guía de implementación por rol para la integración con Canvas.",
    setupOverview: "Resumen de configuración",
    detailedGuide: "Guía detallada",
    startHere: "Empiece aquí",
    eachRoleCompletesADifferentPartOf: "Cada rol completa una parte de la configuración",
    theseChecksConfirmThisServiceIsReachable:
      "Estas comprobaciones confirman que el servicio es accesible. Un administrador aún debe verificar en Canvas la instalación, los permisos de la clave de desarrollador y la activación del tema.",
    setupResponsibilities: "Responsabilidades de configuración",
    role: "Rol",
    canvasAdministrator: "Administrador de Canvas",
    installAndVerify: "Instalar y verificar",
    createTheAPIAndLTIDeveloperKeys:
      "Cree las claves de desarrollador de API y LTI, instale la herramienta con el ID de cliente en la cuenta raíz, verifique la navegación de la cuenta y del curso, registre el ID de implementación y agregue el script del detector al tema activo de Canvas.",
    requiredAdministratorScopes: "Permisos requeridos para el administrador",
    accountsAccountCoursesPermissionsAndCourseDetails: "cuentas, cursos de la cuenta, permisos y detalles del curso",
    requiredStudentScope: "Permiso requerido para el estudiante",
    instructor: "Docente",
    prepareEachCourse: "Preparar cada curso",
    launchTheCourseToolConnectCanvasSet:
      "Abra la herramienta del curso, conecte la cuenta de Canvas, defina la política de contraseña de salida, seleccione las herramientas del curso y active los cuestionarios correspondientes.",
    student: "Estudiante",
    connectAndCheck: "Conectar y verificar",
    connectCanvasOnceFromCourseNavigationThe:
      "Conecte su cuenta de Canvas una sola vez desde la navegación del curso. La comprobación opcional confirma que Safe Online Exam puede abrir la configuración institucional en ese equipo.",
    detailedRolloutOrder: "Orden detallado de implementación",
    deployTheServiceAndOpenEachPublic:
      "Implemente el servicio y abra cada comprobación pública anterior. Un resultado satisfactorio del servicio no garantiza que la instalación en Canvas esté completa.",
    createTheCanvasAPIDeveloperKeyWith:
      "Cree la clave de desarrollador de la API de Canvas con todos los permisos de la aplicación, incluidos los de código de acceso al cuestionario, identificación de la cuenta raíz, permisos, detalles del curso y token de sesión del estudiante. Luego configure el retorno de OAuth en ",
    createOrRefreshTheLTI13:
      "Cree o actualice la clave de desarrollador de LTI 1.3 desde la URL pública de configuración LTI, instálela con el ID de cliente en la cuenta raíz, verifique ambas ubicaciones de navegación y guarde el ID de implementación de Canvas en la configuración del despliegue.",
    openTheAdministratorDashboardCompleteItsSeparate:
      "Abra el panel de administración, complete su autorización OAuth independiente y pruebe la actualización del curso, la visualización de credenciales, el restablecimiento, el cambio de código, la conexión de cursos y la distribución de herramientas en un curso de prueba.",
    loadTheDetectorScriptThroughTheActive:
      "Cargue el script del detector mediante el tema activo de Canvas. Antes de ampliar la implementación, pida a un docente que configure los valores predeterminados del curso y a un estudiante que complete la conexión, compruebe la configuración e inicie Safe Online Exam en condiciones reales."
  },
  adminWorkspaceSections: {
    ready: "Listo",
    configuredUnpublished: "Configurado — sin publicar",
    configuredOpensLater: "Configurado — apertura posterior",
    configuredClosed: "Configurado — cerrado",
    configuredReviewCanvasStatus: "Configurado — revise el estado en Canvas",
    configuredRefreshNeeded: "Configurado — requiere actualización",
    configuredNotFoundInCanvas: "Configurado — no se encontró en Canvas",
    configuredFinishSetup: "Configurado — complete la configuración",
    configuredNotReady: "Configurado — pendiente",
    safeOnlineExam: "Safe Online Exam",
    configuredCourses: "Cursos configurados",
    connect: " Conectar",
    searchNameCodeTeacherTermOrID: "Buscar por nombre, código, docente, período o ID",
    searchConfiguredCourses: "Buscar cursos configurados",
    operationalTerm: "Período académico vigente",
    noActiveCanvasTerms: "Sin períodos activos en Canvas",
    showPastAndOtherCourses: "Mostrar cursos anteriores y otros cursos",
    loadingConfiguredCourses: " Cargando cursos configurados…",
    noMatchingConfiguredCourses: "No hay cursos configurados que coincidan.",
    noCoursesHaveConfiguredSafeOnlineExam: "Aún no se ha configurado Safe Online Exam en ningún curso.",
    noConfiguredCoursesAreActiveInThe: "No hay cursos configurados activos en el período vigente.",
    courseId: "Curso {id}",
    enabledassessmentcountOfAssessmentCountAssessmentsRequireSafeOnline:
      "{enabledAssessmentCount} de {assessmentCount} evaluaciones requieren Safe Online Exam",
    loading: "Cargando…",
    loadMoreCourses: "Cargar más cursos",
    course: "Curso ",
    noCourseCode: "Sin código de curso",
    coursePasswords: " Contraseñas del curso",
    rotateExitPassword: " Cambiar contraseña de salida",
    courseContentRefreshedFromCanvas: "Se actualizó el contenido del curso desde Canvas.",
    refreshCourse: " Actualizar curso",
    resetCourse: " Restablecer curso",
    approvedToolsForThisCourse: "Herramientas aprobadas para este curso",
    assignedToolsAreAvailableToInstructorsCourse:
      "Los docentes pueden usar las herramientas asignadas en todo el curso o en cuestionarios individuales.",
    of: " de ",
    assigned: " asignadas",
    nameIsNowAvailableInThisCourse: "{name} ya está disponible en este curso.",
    nameWasRemovedFromThisCourse: "Se quitó {name} de este curso.",
    assignedTab: "Asignada",
    available: "Disponible",
    assessments: "Evaluaciones",
    configured: " con configuración · ",
    total: " en total",
    newQuiz: "Cuestionario nuevo",
    classicQuiz: "Cuestionario clásico",
    canvasStatusNeedsReview: "Revise el estado en Canvas",
    canvasStatusUnavailable: "Estado de Canvas no disponible",
    published: "Publicado",
    unpublished: "Sin publicar",
    requiresSafeExamBrowser: "Requiere Safe Exam Browser",
    browserNotRequired: "Navegador opcional",
    revealPasswords: " Mostrar contraseñas",
    assessmentResetToTheCourseDefaults: "Se restablecieron los valores predeterminados del curso para esta evaluación.",
    resetSettings: " Restablecer configuración",
    resetThisAssessmentSExitPasswordTo:
      "¿Restablecer la contraseña de salida de esta evaluación al valor vigente del curso o al definido por la administración?",
    assessmentExitPasswordResetToTheCourse:
      "Se restableció la contraseña de salida predeterminada del curso para esta evaluación.",
    resetExitPassword: " Restablecer contraseña de salida",
    canvasAccessCodeRotated: "Se cambió el código de acceso de Canvas.",
    rotateAccessCode: " Cambiar código de acceso",
    safeOnlineExamDisabledForThisAssessment: "Se desactivó Safe Online Exam para esta evaluación.",
    disable: " Desactivar",
    safeOnlineExamEnabledForThisAssessment: "Se activó Safe Online Exam para esta evaluación.",
    enableSafeOnlineExam: " Activar Safe Online Exam",
    noSyncedAssessments: "Sin evaluaciones sincronizadas",
    refreshThisCourseToDiscoverClassicQuizzes: "Actualice este curso para buscar cuestionarios clásicos y nuevos.",
    selectACourse: "Seleccione un curso",
    chooseACanvasCourseToInspectIts: "Elija un curso de Canvas para revisar su configuración de Safe Online Exam.",
    institutionWideSettings: "Configuración general de la institución",
    approvedExamTools: "Herramientas de evaluación aprobadas",
    defineTrustedLaunchURLsAndResourceRules:
      "Defina una sola vez las URL de inicio confiables y las reglas de acceso a recursos. Luego asigne cada herramienta a los cursos que la necesiten.",
    newExamTool: " Nueva herramienta de evaluación",
    examToolLibrary: "Biblioteca de herramientas de evaluación",
    instructorsCanUseAssignedToolsWithoutEntering:
      "Los docentes pueden usar las herramientas asignadas sin ingresar dominios ni reglas de URL.",
    tools: " herramientas",
    noDescription: "Sin descripción",
    launchURL: "URL de inicio",
    pending: " pendientes",
    needRetry: " por reintentar",
    assignCourses: " Asignar cursos",
    retry: " Reintentar",
    edit: " Editar",
    delete: " Eliminar",
    noApprovedExamTools: "No hay herramientas de evaluación aprobadas",
    createAToolForServicesSuchAs:
      "Cree una herramienta para servicios como Desmos o GeoGebra y asígnela desde un curso.",
    createFirstExamTool: " Crear primera herramienta de evaluación",
    active: "Activo",
    completed: "Finalizado",
    deleted: "Eliminado",
    assignedOne: "Asignada a {count} curso",
    assignedOther: "Asignada a {count} cursos"
  },
  examToolsIndex: {
    anyURLOnDomain: "Cualquier URL del dominio",
    exactURL: "URL exacta",
    removeURL: "Quitar URL",
    noExtraURLsConfigured: "Sin URL adicionales configuradas.",
    addThePageStudentsShouldOpenThen:
      "Agregue la página que deben abrir los estudiantes y solo las páginas o archivos adicionales que la herramienta necesita en Safe Exam Browser.",
    addTool: " Agregar herramienta",
    addYouTubeVideo: " Agregar video de YouTube",
    newCustomTool: "Nueva herramienta personalizada",
    enabledByDefault: "Activada por defecto",
    disabledByDefault: "Desactivada por defecto",
    schoolPreset: "Plantilla institucional",
    video: "Video",
    preloaded: "Precargada",
    custom: "Personalizada",
    close: "Cerrar",
    view: "Ver",
    edit: "Editar",
    name: "Nombre",
    toolName: "Nombre de la herramienta",
    youtubeVideoLink: "Enlace del video de YouTube",
    startPage: "Página de inicio",
    pasteAYouTubeLink: "Pegue un enlace de YouTube",
    pasteAWatchShareShortsOrEmbed:
      "Pegue un enlace de reproducción, de uso compartido, de Shorts o de inserción. Los estudiantes podrán reproducir el video sin poder iniciar sesión ni navegar en YouTube.",
    thisIsThePageStudentsOpenIt: "Esta es la página que abren los estudiantes. Se permite tal como se ingresa.",
    videoOnlyAccess: "Acceso exclusivo al video",
    theSecureBrowserPermitsOnlyTheEmbedded:
      "El navegador seguro solo permite el reproductor integrado, la transmisión del video y sus miniaturas.",
    videoPlayer: "Reproductor de video",
    pasteAValidYouTubeVideoLink: "Pegue un enlace válido de video de YouTube",
    privateAgeRestrictedOrSignInRequired:
      "Los videos privados, con restricción de edad o que requieren iniciar sesión no funcionarán durante la evaluación.",
    extraPagesStudentsCanUse: "Páginas adicionales para estudiantes",
    addAPageFileOrWebsiteOnly:
      "Agregue una página, un archivo o un sitio web solo si la herramienta lo necesita después de abrirse.",
    addLocation: " Agregar ubicación",
    addASecureHttpsAddress: "Agregue una dirección segura con https://",
    noAdditionalResourcePaths: "Sin rutas adicionales de recursos.",
    thisDefinitionIsManagedByYourCanvas:
      "El administrador de Canvas gestiona esta definición. Puede activarla o desactivarla para el curso.",
    anythingNotListedHereIsBlockedIncluding:
      "Se bloquea todo lo que no figure aquí, incluidas las páginas no relacionadas y otros sitios web.",
    duplicateThisToolInOtherInstructorCourses: "Duplicar esta herramienta en otros cursos donde imparte clases",
    saveCourseDefaultsBeforeDuplicatingANew:
      "Guarde los valores predeterminados del curso antes de duplicar una herramienta nueva o editada",
    duplicateToCourses: " Duplicar en cursos",
    removeTool: " Quitar herramienta",
    noToolsConfigured: "Sin herramientas configuradas.",
    websiteAddress: "Dirección del sitio web",
    addressToAllow: "Dirección que se permitirá",
    whatShouldStudentsBeAbleToOpen: "¿Qué deben poder abrir los estudiantes?",
    thisOnePageOrFile: "Solo esta página o archivo",
    oneSpecificLink: "Un enlace específico",
    thisAddressAndRelatedLinks: "Esta dirección y enlaces relacionados",
    anythingUnderOneWebAddress: "Todo lo que esté bajo una dirección web",
    thisWholeWebsite: "Todo este sitio web",
    useOnlyWhenOneLinkIsNot: "Úselo solo si un enlace no es suficiente",
    removeThisLocation: "Quitar esta ubicación",
    thisIsHostedBy: "Este recurso se aloja en ",
    notTheStartPageSWebsiteStudents:
      ", fuera del sitio de la página de inicio. Los estudiantes podrán abrirlo durante la evaluación.",
    iUnderstandThisLetsStudentsOpenAny:
      "Entiendo que esto permite a los estudiantes abrir cualquier página HTTPS de este sitio durante la evaluación.",
    enterTheWebsiteOrExactPageStudents: "Ingrese el sitio web o la página exacta que podrán abrir los estudiantes.",
    useAConcreteWebsiteOrExactHTTPS:
      "Use un sitio web específico o una página HTTPS exacta sin comodines ni expresiones regulares.",
    useACompleteHTTPSAddressWithoutA: "Use una dirección HTTPS completa sin usuario, contraseña ni puerto.",
    enterACompleteHTTPSAddressSuchAs: "Ingrese una dirección HTTPS completa, como https://example.edu/resource.",
    enterOnlyAConcreteHostnameSuchAs: "Ingrese solo un nombre de host específico, como example.edu.",
    enterAConcretePublicHostnameSuchAs: "Ingrese un nombre de host público específico, como example.edu.",
    allowedWebsiteValueError: "Sitio web permitido {value}: {error}",
    enterTheHTTPSPageStudentsShouldOpen: "Ingrese la página HTTPS que deben abrir los estudiantes.",
    useAddYouTubeVideoForAVideo:
      "Para un video, use «Agregar video de YouTube» y evite agregar una página general de YouTube.",
    invalidToolAddress: "Ingrese una dirección HTTPS completa, como https://example.edu/tool.",
    pasteAYouTubeWatchShareShortsOr:
      "Pegue un enlace de YouTube de reproducción, de uso compartido, de Shorts o de inserción.",
    useOneYouTubeVideoLinkSuchAs:
      "Use un solo enlace de video de YouTube, como https://youtu.be/VIDEO_ID o https://www.youtube.com/watch?v=VIDEO_ID.",
    enterThePageFileOrWebsiteStudents: "Ingrese la página, el archivo o el sitio web que podrán usar los estudiantes.",
    useAddYouTubeVideoForAVideoAsAnExtraLocation:
      "Para un video, use «Agregar video de YouTube» en lugar de incluirlo como ubicación adicional.",
    chooseASpecificAddressBelowTheWebsite:
      "Elija una dirección específica dentro del sitio, como https://example.edu/help.",
    forAWholeWebsiteEnterOnlyIts: "Para permitir todo el sitio web, ingrese solo su dirección, como example.edu.",
    confirmThatStudentsMayUseThisWhole:
      "Confirme que los estudiantes pueden usar todo este sitio durante la evaluación.",
    invalidPageAddress: "Ingrese una dirección HTTPS completa, como https://example.edu/page.",
    thisTool: "Esta herramienta",
    theAddressAbove: "la dirección anterior",
    studentsCanOpenOnlyValue: "Los estudiantes solo pueden abrir {value}.",
    studentsCanOpenValueAndLinksBelow: "Los estudiantes pueden abrir {value} y los enlaces bajo esa dirección.",
    studentsCanOpenAnyHTTPSPageOn: "Los estudiantes pueden abrir cualquier página HTTPS de {value}.",
    onePublicVideo: "Un video público",
    startPageOnly: "Solo la página de inicio",
    thisQuizUsesTheCourseDefaultsCheck:
      "Este cuestionario usa los valores predeterminados del curso. Marque una casilla para personalizar la selección.",
    thisQuizHasItsOwnToolSelection:
      "Este cuestionario tiene su propia selección de herramientas. Solo las marcadas se incluirán en su configuración de Safe Online Exam.",
    resetToCourseDefaults: "Restablecer valores del curso",
    courseDefaultEnabled: "En el curso: activada por defecto",
    courseDefaultDisabled: "En el curso: desactivada por defecto",
    extraLocationsOne: "{count} ubicación adicional",
    extraLocationsOther: "{count} ubicaciones adicionales"
  },
  instructorCourseToolCopy: {
    instructorCoursesCouldNotBeLoaded: "No se pudieron cargar los cursos donde imparte clases.",
    thisExamToolCouldNotBeCopied: "No se pudo copiar esta herramienta de evaluación.",
    duplicateExamTool: "Duplicar herramienta de evaluación",
    copy: "Copiar ",
    examTool: "herramienta de evaluación",
    closeDuplicateExamTool: "Cerrar el diálogo de duplicación de la herramienta",
    noNewCopiesWereNeeded: "No se necesitaron copias nuevas.",
    alreadyUpToDateIn: "Ya está actualizada en ",
    course: "curso",
    courses: "cursos",
    couldNotAddThisToolTo: " No se pudo agregar esta herramienta a ",
    removeAnExistingToolInThoseCourses: " Quite una herramienta existente de esos cursos y vuelva a intentarlo.",
    tryAgainInAMoment: " Vuelva a intentarlo en un momento.",
    loadingYourInstructorCourses: "Cargando los cursos donde imparte clases…",
    chooseDestinationCourses: "Elija los cursos de destino",
    canvasVerifiesYourInstructorAccessAgainBefore:
      "Canvas vuelve a verificar su acceso como docente antes de agregar la herramienta.",
    selectAll: "Seleccionar todos",
    canvasDidNotFindAnotherActiveCourse: "Canvas no encontró otro curso activo en el que sea docente.",
    done: "Listo",
    cancel: "Cancelar",
    copying: "Copiando…",
    addedOne: "Se agregó a {copiedCount} curso.",
    addedOther: "Se agregó a {copiedCount} cursos.",
    duplicateOne: "Duplicar en {selectedCount} curso",
    duplicateOther: "Duplicar en {selectedCount} cursos"
  },
  instructorDashboard: {
    blockedReadiness: "Listos: {ready}. Configurados pero pendientes: {blocked}.",
    scheduledReadiness: "Listos: {ready}. Configurados y en espera de la apertura en Canvas: {blocked}.",
    setAnExitPasswordInSettingsBefore:
      "Defina una contraseña de salida en Configuración antes de activar Safe Online Exam.",
    theSafeOnlineExamSettingCouldNot: "No se pudo actualizar la configuración de Safe Online Exam.",
    safeOnlineExamDisabled: "Se desactivó Safe Online Exam.",
    safeOnlineExamEnabled: "Se activó Safe Online Exam.",
    safeOnlineExamConfiguredPublishAndCheck:
      "Se configuró Safe Online Exam. Publique el cuestionario y verifique en Canvas que esté listo antes de que los estudiantes empiecen.",
    couldNotRefreshCanvasContent: "No se pudo actualizar el contenido de Canvas.",
    courseDefaultsSaved: "Se guardaron los valores predeterminados del curso.",
    courseSetupCompleteYouCanNowEnable:
      "Se completó la configuración del curso. Ya puede activar su primera evaluación.",
    safeOnlineExam: "Safe Online Exam",
    courseCourseId: "Curso {courseId}",
    total: "Total",
    ready: "Listo",
    configured: "Configurado",
    refreshCanvasContent: "Actualizar contenido de Canvas",
    settings: " Configuración",
    assessments: "Evaluaciones",
    searchQuizzes: "Buscar cuestionarios",
    setAnExitPasswordInCourseDefaults:
      " Defina una contraseña de salida en Valores predeterminados del curso antes de activar Safe Online Exam para estos cuestionarios.",
    canvasContent: "Contenido de Canvas",
    browserNotRequired: "Navegador opcional",
    canvas: "Canvas:",
    openInCanvas: "Abrir en Canvas",
    quizSettings: "Configuración del cuestionario",
    disableSafeOnlineExam: "Desactivar Safe Online Exam",
    enableSafeOnlineExam: "Activar Safe Online Exam",
    setAnExitPasswordInCourseDefaultsEnablingSafeOnlineExam:
      "Defina una contraseña de salida en Valores predeterminados del curso antes de activar Safe Online Exam",
    disable: "Desactivar",
    enable: "Activar",
    noQuizzesInThisCourse: "Este curso no tiene cuestionarios",
    noQuizzesFound: "No se encontraron cuestionarios",
    tryADifferentSearch: "Pruebe otra búsqueda.",
    quizSettingsSaved: "Se guardó la configuración del cuestionario.",
    quizResetToCourseDefaults: "Se restablecieron los valores predeterminados del curso para el cuestionario.",
    published: "Publicado",
    unpublished: "Sin publicar",
    needsReview: "Requiere revisión",
    needsRefresh: "Requiere actualización",
    opensAt: "Apertura: {opens}",
    closesAt: "Cierre: {closes}",
    configuredPublishInCanvas: "Configurado — publicar en Canvas",
    configuredNotOpenYet: "Configurado — aún no disponible",
    configuredClosed: "Configurado — cerrado",
    configuredReviewCanvasStatus: "Configurado — revise el estado en Canvas",
    configuredRefreshNeeded: "Configurado — requiere actualización",
    configuredNotFoundInCanvas: "Configurado — no se encontró en Canvas",
    configuredFinishSetup: "Configurado — complete la configuración",
    configuredNotReady: "Configurado — pendiente",
    loadingAssessmentSettings: "Cargando configuración de la evaluación",
    loadingSettingsInline: " Cargando configuración de la evaluación…"
  },
  instructorDefaults: {
    reviewTheHighlightedPasswordRequirementsBeforeSaving:
      "Revise los requisitos de contraseña resaltados antes de guardar.",
    reviewTheWebsiteAccessSettingsBeforeSaving:
      "Revise la configuración de acceso a sitios web antes de guardar. {urlError}",
    fixThisToolBeforeSavingToolError: "Corrija esta herramienta antes de guardar: {toolError}",
    courseDefaultsCouldNotBeSaved: "No se pudieron guardar los valores predeterminados del curso.",
    courseSettings: "Configuración del curso",
    safeOnlineExamCoursePolicy: "Política de Safe Online Exam del curso",
    closeDefaults: "Cerrar valores predeterminados",
    closeCourseSettings: "Cerrar configuración del curso",
    courseSettingsSections: "Secciones de configuración del curso",
    security: "Seguridad",
    passwordsAndExits: "Contraseñas y salidas",
    advanced: "Opciones avanzadas",
    websiteAccessRules: "Reglas de acceso a sitios web",
    examTools: "Herramientas de evaluación",
    approvedStudentTools: "Herramientas aprobadas para estudiantes",
    cancel: "Cancelar",
    saveDefaults: " Guardar valores predeterminados",
    startPassword: "Contraseña de inicio",
    requireAStartPassword: "Solicitar contraseña de inicio",
    addASecondCheckBeforeAnAssessment:
      "Agregue una segunda verificación antes de abrir una evaluación en Safe Online Exam.",
    enterAReplacementPasswordOrLeaveBlank: "Ingrese otra contraseña o deje el campo vacío para conservar la actual",
    disabled: "Desactivado",
    exitPassword: "Contraseña de salida",
    thisCoursePasswordIsRequiredBeforeYou: "Debe definir esta contraseña del curso para activar Safe Online Exam.",
    enterOneToContinue: "Ingrese una para continuar.",
    leaveThisBlankToKeepTheCurrent: "Deje este campo vacío para conservar la protección actual.",
    enterAnExitPassword: "Ingrese una contraseña de salida",
    enterAReplacementPassword: "Ingrese una contraseña nueva",
    advancedWebsiteAccess: "Acceso avanzado a sitios web",
    addURL: "Agregar URL",
    useExamToolsForStudentResourcesWhenever:
      "Use herramientas de evaluación para los recursos estudiantiles siempre que sea posible. Agregue URL solo cuando sea necesario."
  },
  instructorOnboarding: {
    welcome: "Bienvenida",
    exitPassword: "Contraseña de salida",
    examTools: "Herramientas de evaluación",
    firstAssessment: "Primera evaluación",
    reviewTheHighlightedPasswordRequirementsBeforeContinuing:
      "Revise los requisitos de contraseña resaltados antes de continuar.",
    reviewTheExamToolSettingsBeforeContinuing:
      "Revise la configuración de las herramientas de evaluación antes de continuar. {toolError}",
    reviewTheHighlightedPasswordRequirementsBeforeFinishing:
      "Revise los requisitos de contraseña resaltados antes de finalizar la configuración.",
    reviewTheExamToolSettingsToolError: "Revise la configuración de las herramientas de evaluación. {toolError}",
    courseSetupCouldNotBeCompleted: "No se pudo completar la configuración del curso.",
    letSGetYourCourseReady: "Prepare su curso",
    youWillSetOneRequiredExitPassword:
      "Defina la contraseña de salida obligatoria, elija las herramientas que necesiten los estudiantes y active una evaluación.",
    setYourCourseExitPassword: "Defina la contraseña de salida del curso",
    studentsNeedThisPasswordToLeaveA:
      "Los estudiantes necesitan esta contraseña para salir de una sesión de Safe Online Exam.",
    chooseCourseExamTools: "Elija las herramientas de evaluación del curso",
    addTheApprovedToolsStudentsNeedDuring:
      "Agregue las herramientas aprobadas que necesiten los estudiantes durante la evaluación. Puede omitir este paso si no necesitan ninguna.",
    enableTheFirstAssessment: "Active la primera evaluación",
    finishThisGuideThenChooseAnAssessment:
      "Complete esta guía y elija una evaluación de la lista del curso para activar Safe Online Exam.",
    guidedCourseSetup: "Configuración guiada del curso",
    setUpSafeOnlineExam: "Configurar Safe Online Exam",
    closeSetup: "Cerrar configuración",
    coursenameIsConnectedToCanvasCompleteThe:
      "Se conectó {courseName} con Canvas. Complete la política obligatoria del curso antes de gestionar las evaluaciones.",
    coursenameIsConnectedToCanvasReviewThese:
      "Se conectó {courseName} con Canvas. Revise estos pasos y gestione los cambios posteriores desde Configuración.",
    courseSetupProgress: "Progreso de configuración del curso",
    step: "Paso ",
    of: " de ",
    whatYouWillSetUp: "Qué va a configurar",
    requiredBeforeAnAssessmentCanBeEnabled: "Requisito para activar una evaluación.",
    optionalToolsStudentsCanUseDuringThe:
      "Herramientas opcionales que los estudiantes pueden usar durante la evaluación.",
    youCanAlwaysChangeTheseLaterIn:
      "Podrá cambiar estas opciones en Configuración del curso o para un cuestionario específico.",
    finishLater: "Finalizar después",
    back: " Atrás",
    saving: "Guardando…",
    saveAndFinish: "Guardar y finalizar",
    continue: " Continuar",
    alreadyEnabledOne:
      "Ya hay {enabledAssessmentCount} evaluación activa. Complete esta guía y use la lista del curso cuando necesite hacer ajustes.",
    alreadyEnabledOther:
      "Ya hay {enabledAssessmentCount} evaluaciones activas. Complete esta guía y use la lista del curso cuando necesite hacer ajustes."
  },
  instructorSettingsDialog: {
    managedByServer: "gestionada por el servidor",
    reviewTheHighlightedQuizPasswordRequirementsBefore:
      "Revise los requisitos de contraseña del cuestionario resaltados antes de guardar.",
    reviewTheWebsiteAccessSettingsBeforeSaving:
      "Revise la configuración de acceso a sitios web antes de guardar. {urlError}",
    fixThisToolBeforeSavingToolError: "Corrija esta herramienta antes de guardar: {toolError}",
    safeOnlineExamSettingsCouldNotBe: "No se pudo guardar la configuración de Safe Online Exam.",
    couldNotResetQuizDefaults: "No se pudieron restablecer los valores predeterminados del cuestionario.",
    quizSettings: "Configuración del cuestionario",
    closeSettings: "Cerrar configuración",
    resetToDefaults: "Restablecer valores predeterminados",
    cancel: "Cancelar",
    saveSettings: " Guardar configuración",
    savedPasswordsCouldNotBeRevealed: "No se pudieron mostrar las contraseñas guardadas.",
    savedPasswords: "Contraseñas guardadas",
    instructorOnlyRevealedValuesHideAutomaticallyAfter:
      "Solo para docentes. Los valores se ocultan automáticamente después de 30 segundos.",
    revealing: "Mostrando…",
    revealSavedPasswords: "Mostrar contraseñas guardadas",
    start: "Inicio",
    exit: "Salida",
    hidePasswords: "Ocultar contraseñas",
    hiddenManagedDefault: "Valor predeterminado administrado oculto",
    notSet: "Sin definir",
    sebPASSWORDMINLENGTHSEBPASSWORDMAX:
      "De {SEB_PASSWORD_MIN_LENGTH} a {SEB_PASSWORD_MAX_LENGTH} caracteres después de quitar los espacios iniciales y finales",
    atLeast5DifferentLettersOrNumbers: "Al menos 5 letras o números diferentes",
    noCommonWordsSequencesOrRepeatedPatterns: "Sin palabras comunes, secuencias ni patrones repetidos",
    noControlOrInvisibleFormattingCharacters: "Sin caracteres de control ni de formato invisible",
    differentFromTheSavedOtherLabelPasswordChecked:
      "Distinta de la contraseña de {otherLabel} guardada (se verifica al guardar)",
    differentFromTheOtherLabelPassword: "Distinta de la contraseña de {otherLabel}",
    passwordRequirements: "Requisitos de contraseña",
    startAndExitPasswordsMustBeDifferent:
      "Las contraseñas de inicio y de salida deben ser distintas. Use la contraseña de salida solo cuando un estudiante necesite permiso para salir de Safe Exam Browser.",
    passwordRequiredExit: "Ingrese una contraseña de salida del curso antes de continuar.",
    passwordRequiredStart: "Ingrese una contraseña de inicio antes de continuar."
  },
  instructorSettingsSections: {
    exitPasswordRequired:
      "Mientras Safe Online Exam esté activo, se requiere una contraseña de salida del curso, del cuestionario o administrada por el servidor.",
    examStartPassword: "Contraseña de inicio de la evaluación",
    setAQuizSpecificStartPassword: "Definir una contraseña de inicio para este cuestionario",
    otherwiseThisQuizUsesTheCourseDefault: "De lo contrario, se usará la contraseña predeterminada del curso.",
    otherwiseThisQuizHasNoStartPassword: "De lo contrario, este cuestionario no tendrá contraseña de inicio.",
    enterAReplacementPasswordOrLeaveBlank: "Ingrese otra contraseña o deje el campo vacío para conservar la actual",
    usingCourseDefault: "Se usa el valor predeterminado del curso",
    exitPassword: "Contraseña de salida",
    useADifferentExitPasswordForThis: "Usar otra contraseña de salida para este cuestionario",
    otherwiseThisQuizUsesTheCourseOr:
      "De lo contrario, se usará la contraseña predeterminada del curso o la administrada por el servidor.",
    advancedWebsiteAccess: "Acceso avanzado a sitios web",
    useThisOnlyWhenAnExamTool: "Use esta opción solo si ninguna herramienta de evaluación permite acceder al recurso.",
    allowedURLs: "URL permitidas",
    addURL: "Agregar URL",
    examTools: "Herramientas de evaluación",
    toolsForThisQuizOnly: "Herramientas exclusivas de este cuestionario",
    addAToolHereWhenItShould:
      "Agregue aquí una herramienta si desea excluirla del catálogo del curso. Sus reglas de URL se aplican solo a este cuestionario."
  },
  sebAuthorization: {
    connectCanvas: "Conectar con Canvas",
    authorizeCanvasAccessSoThisToolCan:
      "Autorice el acceso a Canvas para que esta herramienta pueda leer los cuestionarios y definir códigos de acceso para este curso.",
    connectCanvasOnceThenReturnToThe:
      "Conecte su cuenta de Canvas una sola vez y vuelva al cuestionario de Safe Online Exam que seleccionó.",
    connectCanvasOnceToOpenSafeOnline:
      "Conecte su cuenta de Canvas una sola vez para abrir cuestionarios de Safe Online Exam sin volver a iniciar sesión.",
    theCanvasConnectionWindowWasClosedBefore:
      "La ventana se cerró antes de completar la conexión con Canvas. Vuelva a intentarlo cuando esté listo.",
    connecting: "Conectando…",
    canvasConnected: "Conexión con Canvas establecida",
    returningToSafeOnlineExam: "Volviendo a Safe Online Exam.",
    yourCanvasConnectionIsReadyReturnTo:
      "La conexión con Canvas está lista. Vuelva a Canvas y abra Safe Online Exam desde la navegación del curso o de la cuenta.",
    returnToCanvas: " Volver a Canvas",
    canvasConnectionWasNotCompleted: "No se completó la conexión con Canvas",
    canvasDidNotAuthorizeThisConnectionReturn:
      "Canvas no autorizó la conexión. Vuelva a la herramienta del curso y seleccione «Conectar con Canvas» para reintentarlo.",
    returnToCanvasTool: " Volver a la herramienta de Canvas"
  },
  sebExit: {
    assessmentComplete: "Evaluación finalizada",
    safeExamBrowserWillCloseThisSession:
      "Safe Exam Browser cerrará esta sesión automáticamente. Use el botón si sigue abierta.",
    returnToTheSubmittedAssessmentResultsPage:
      "Vuelva a la página de resultados de la evaluación entregada para terminar de cerrar Safe Exam Browser.",
    quitSafeExamBrowser: "Salir de Safe Exam Browser",
    remainingSRemaining: "Quedan {remaining} s",
    safeExamBrowserClosing: "Cerrando Safe Exam Browser",
    safeExamBrowserShouldCloseThisSession:
      "Safe Exam Browser debería cerrar esta sesión. Si la ventana sigue abierta, vuelva a usar el botón.",
    quitAgain: "Volver a salir",
    quittingAutomatically: "Saliendo automáticamente",
    quittingNow: "Saliendo ahora"
  },
  sebLaunch: {
    retryLaunch: "descárguelo, vuelva a su curso en Canvas y abra de nuevo la evaluación.",
    retryAssessment: "descárguelo, vuelva a su curso en Canvas y abra otra vez la evaluación.",
    retrySetup: "descárguelo, vuelva al curso y repita la comprobación de configuración.",
    retryQuiz: "descárguelo, vuelva a su curso en Canvas y abra de nuevo el cuestionario.",
    safeExamBrowserRequired: "Se requiere Safe Exam Browser",
    beforeOpeningThisAssessmentYouCanRun:
      "Antes de abrir esta evaluación, puede comprobar la configuración de este equipo de forma opcional.",
    openThisAssessmentInSafeExamBrowser:
      "Abra esta evaluación en Safe Exam Browser cuando esté listo. Si se le solicita, permita que se abra Safe Exam Browser.",
    setupCheckRecommended: "Comprobar configuración (recomendado)",
    setupCheck: "Comprobar configuración",
    openSafeExamBrowser: "Abrir Safe Exam Browser",
    reopenSafeOnlineExamFromCanvasAnd: "Vuelva a abrir Safe Online Exam desde Canvas e inténtelo de nuevo.",
    safeOnlineExamCouldNotPrepareThis:
      "Safe Online Exam no pudo preparar este cuestionario. Vuelva a abrirlo desde Canvas e inténtelo de nuevo",
    openingSafeExamBrowser: "Abriendo Safe Exam Browser…",
    preparing: "Preparando…",
    thisSafeExamBrowserLaunchHasEnded: "Este inicio de Safe Exam Browser ha finalizado",
    eachLaunchLinkCanBeUsedOnly:
      "Cada enlace de inicio se puede usar una sola vez. Si aún lo necesita, vuelva a su curso en Canvas y abra de nuevo la evaluación.",
    startANewLaunch: "Iniciar de nuevo",
    tryOpeningAgain: "Volver a intentar abrir",
    openingYourQuiz: "Abriendo el cuestionario",
    safeExamBrowserIsOpeningYourSelected:
      "Safe Exam Browser está abriendo el cuestionario seleccionado. Si el navegador se lo solicita, seleccione «Abrir Safe Exam Browser».",
    launchTitle: "Abriendo Safe Exam Browser",
    weReOpeningYourSetupCheckIn:
      "Estamos abriendo la comprobación de configuración en Safe Exam Browser. Si el navegador se lo solicita, seleccione «Abrir Safe Exam Browser».",
    weReOpeningYourAssessmentInSafe:
      "Estamos abriendo la evaluación en Safe Exam Browser. Si el navegador se lo solicita, seleccione «Abrir Safe Exam Browser».",
    weReOpeningSafeExamBrowserIf:
      "Estamos abriendo Safe Exam Browser. Si el navegador se lo solicita, seleccione «Abrir Safe Exam Browser».",
    returnToCourse: " Volver al curso",
    needSafeExamBrowser: "¿Necesita Safe Exam Browser?",
    ifItDidNotOpen: "Si no se abrió, ",
    downloadSafeExamBrowser: " Descargar Safe Exam Browser"
  },
  sebSessionStart: {
    reopenThisQuizFromCanvasInSafe: "Vuelva a abrir este cuestionario desde Canvas en Safe Exam Browser.",
    canvasReturnedAnInvalidLaunchDestination: "Canvas devolvió un destino de inicio no válido.",
    canvasCouldNotOpenThisQuiz: "Canvas no pudo abrir este cuestionario.",
    quizCouldNotOpen: "No se pudo abrir el cuestionario",
    openingYourQuiz: "Abriendo el cuestionario",
    errorQuitSafeExamBrowserReturnTo: "{error} Salga de Safe Exam Browser, vuelva a Canvas e inicie de nuevo.",
    connectingToCanvas: "Conectando con Canvas…"
  },
  sebSetupCheck: {
    yourCanvasConnectionNeedsToBeRenewed: "Debe renovar la conexión con Canvas antes de comprobar este equipo.",
    canvasConnectionCouldNotBeVerified: "No se pudo verificar la conexión con Canvas.",
    deviceSetup: "Configuración del equipo",
    safeExamBrowserSetupCheck: "Comprobación de configuración de Safe Exam Browser",
    closeSetupCheck: "Cerrar comprobación de configuración",
    thisConfirmsYourCanvasConnectionThenOpens:
      "Se confirmará la conexión con Canvas y se abrirá una prueba breve de Safe Exam Browser en este equipo.",
    ifYourComputerAsksForACertificate: "Si el equipo solicita la contraseña del certificado, ingrésela y seleccione ",
    alwaysAllow: "Permitir siempre",
    whenYourBrowserAsksSelectOpenSafe: "Cuando el navegador se lo solicite, seleccione «Abrir Safe Exam Browser».",
    keepTheCheckOpenUntilEveryItem: "Mantenga abierta la comprobación hasta que finalicen todos los pasos.",
    waitForTheCheckPageToSay:
      "Espere a que la página indique que Safe Online Exam está listo y salga de Safe Exam Browser.",
    cancel: "Cancelar",
    openingSafeExamBrowser: "Abriendo Safe Exam Browser…",
    checkingCanvas: "Verificando Canvas…",
    launchSafeExamBrowserCheck: "Probar Safe Exam Browser",
    reconnectCanvas: " Volver a conectar con Canvas",
    safeOnlineExamSetupConfigurationOpened: "Se abrió la configuración de prueba de Safe Online Exam",
    theCertificateProtectedSetupFileOpenedSuccessfully:
      "Se abrió correctamente el archivo de configuración protegido con certificado.",
    theSetupFileOpenedSuccessfullyCertificateEncryption:
      "Se abrió el archivo de configuración. El cifrado con certificado está desactivado en este entorno.",
    safeExamBrowserDetected: "Se detectó Safe Exam Browser",
    checkingTheSafeExamBrowserRuntimeAnd: "Verificando la ejecución y la identidad de Safe Exam Browser.",
    browserStorageIsAvailable: "Almacenamiento del navegador disponible",
    checkingSessionStorageUsedDuringExamRedirects:
      "Verificando el almacenamiento de sesión utilizado en las redirecciones de la evaluación.",
    ltiServiceIsReachable: "Servicio LTI accesible",
    checkingSecureConnectivityToTheSafeOnline: "Verificando la conexión segura con el servicio de Safe Online Exam.",
    configurationKeyVerified: "Clave de configuración verificada",
    checkingThatThisExactSetupConfigurationCan: "Comprobando si el servidor puede verificar esta configuración exacta.",
    theCertificateProtectedSetupFileDecryptedAnd:
      "Se descifró y cargó el archivo de configuración protegido con certificado.",
    theSetupFileLoadedCertificateEncryptionIs:
      "Se cargó el archivo de configuración. El cifrado con certificado está desactivado en este entorno.",
    safeExamBrowserIsReadyForSafe: "Safe Exam Browser está listo para usar Safe Online Exam.",
    thisPageIsNotRunningInsideSafe: "Esta página se abrió fuera de Safe Exam Browser.",
    sessionStorageRoundTripFailed: "Falló la prueba de escritura y lectura del almacenamiento de sesión.",
    sessionStorageIsWorking: "El almacenamiento de sesión funciona correctamente.",
    sessionStorageIsUnavailableInThisSecure:
      "El almacenamiento de sesión no está disponible en esta sesión del navegador seguro.",
    healthCheckFailed: "Falló la comprobación del servicio.",
    theSafeOnlineExamServiceRespondedNormally: "El servicio de Safe Online Exam respondió con normalidad.",
    theSafeOnlineExamServiceCouldNot: "No se pudo acceder al servicio de Safe Online Exam desde esta sesión.",
    configKeyUnavailable: "Config Key no disponible.",
    configKeyProofRejected: "Se rechazó la prueba de Config Key.",
    theServerVerifiedThisExactSafeOnline: "El servidor verificó esta configuración exacta de Safe Online Exam.",
    theServerCouldNotVerifyThisSetup:
      "El servidor no pudo verificar esta configuración. Vuelva a abrir la comprobación desde Canvas.",
    safeOnlineExamIsReady: "Safe Online Exam está listo",
    checkingSafeOnlineExam: "Verificando Safe Online Exam",
    thisComputerCanOpenEncryptedSafeOnline:
      "Este equipo puede abrir configuraciones cifradas de Safe Online Exam y verificarlas con Safe Online Exam.",
    keepThisWindowOpenWhileTheSetup: "Mantenga esta ventana abierta durante las comprobaciones de configuración.",
    quitSafeExamBrowser: " Salir de Safe Exam Browser"
  },
  studentIndex: {
    theReminderCouldNotBeDismissedTry: "No se pudo descartar el recordatorio. Vuelva a intentarlo.",
    safeOnlineExam: "Safe Online Exam",
    courseValue: "Curso {value}",
    available: "Disponible",
    setupCheck: " Comprobar configuración",
    beforeYourFirstQuiz: "Antes de su primer cuestionario",
    checkThisComputerWhenYouHaveA: "Compruebe este equipo cuando tenga unos minutos",
    theOptionalCheckConfirmsYourCanvasConnection:
      "La comprobación opcional confirma la conexión con Canvas y que Safe Online Exam puede abrir el archivo de configuración institucional en Safe Exam Browser.",
    runSetupCheck: " Comprobar configuración",
    dismissSetupCheckReminder: "Descartar recordatorio de comprobación",
    quizzes: "Cuestionarios",
    openEachQuizInSafeExamBrowser: "Abra cada cuestionario en Safe Exam Browser.",
    someQuizzesCouldNotBeCheckedReopen:
      "No se pudieron verificar algunos cuestionarios. Vuelva a abrir Safe Online Exam en un momento.",
    canvasQuiz: "Cuestionario de Canvas",
    safeExamBrowserRequired: "Se requiere Safe Exam Browser",
    launch: "Iniciar",
    quizzesCouldNotBeChecked: "No se pudieron verificar los cuestionarios",
    noQuizzesAvailable: "No hay cuestionarios disponibles",
    reopenSafeOnlineExamInAMoment: "Vuelva a abrir Safe Online Exam en un momento.",
    thereAreNoSafeOnlineExamQuizzes:
      "En este momento no hay cuestionarios de Safe Online Exam disponibles para usted en este curso."
  },
  libApi: {
    courseReset:
      "Un administrador de Canvas está restableciendo este curso. Espere a que termine y vuelva a abrir Safe Online Exam desde Canvas.",
    safeOnlineExamRequestFailed: "Falló la solicitud de Safe Online Exam",
    canvasNeedsToBeReconnectedBeforeThis: "Para continuar, vuelva a conectar su cuenta de Canvas e inténtelo de nuevo.",
    canvasBlockedThisActionBecauseTheIntegration:
      "Canvas bloqueó esta acción porque la integración carece del permiso necesario. Pida al administrador de Canvas que revise los permisos de la clave de desarrollador.",
    yourCanvasConnectionHasExpiredReconnectCanvas:
      "La conexión con Canvas caducó. Vuelva a conectarse con Canvas e inténtelo de nuevo.",
    canvasCouldNotConfirmThisConnectionRight:
      "Canvas no pudo confirmar la conexión en este momento. Revise su conexión y vuelva a intentarlo en unos minutos.",
    canvasIsNotCurrentlyMakingThisAssessment:
      "Canvas aún no ofrece esta evaluación para su cuenta. Si acaba de publicarse, actualice Canvas y vuelva a intentarlo en unos segundos. De lo contrario, pida al docente que revise la publicación, las fechas de disponibilidad y las asignaciones diferenciadas.",
    canvasAvailabilityCouldNotBeVerifiedRight:
      "No se pudo verificar la disponibilidad en Canvas en este momento. Espere un momento, vuelva a Canvas e inténtelo de nuevo.",
    thisSafeOnlineExamConfigurationIsNo:
      "Esta configuración de Safe Online Exam ya no está vigente. Vuelva a Canvas y abra el cuestionario desde la herramienta del curso.",
    thatAssessmentIsNoLongerAvailableRefresh:
      "La evaluación ya no está disponible. Actualice el contenido del curso e inténtelo de nuevo.",
    safeOnlineExamIsNotEnabledFor:
      "Safe Online Exam está desactivado para esa evaluación. Actívelo en la configuración del curso e inténtelo de nuevo.",
    oneOrMoreWebsitePermissionsCannotBe:
      "No se pudieron guardar uno o más permisos de sitios web. Revise cada URL resaltada e inténtelo de nuevo.",
    weCouldNotSaveAToolBecause:
      "No se pudo guardar una herramienta porque su página de inicio o un enlace adicional no está permitido. Revise cada URL resaltada e inténtelo de nuevo.",
    theNewPasswordDoesNotMeetEvery:
      "La nueva contraseña no cumple todos los requisitos. Revise la lista e inténtelo de nuevo.",
    startAndExitPasswordsMustBeDifferent:
      "Las contraseñas de inicio y de salida deben ser distintas. Use la contraseña de salida solo cuando un estudiante necesite permiso para salir de Safe Exam Browser.",
    setAValidCourseOrQuizExit:
      "Defina una contraseña de salida válida para el curso o cuestionario antes de activar Safe Online Exam.",
    theSavedExitPasswordNoLongerMeets:
      "La contraseña de salida guardada ya no cumple la política de contraseñas. Cámbiela en Configuración del curso.",
    thisCourseAlreadyHas16ExamTools:
      "Este curso ya tiene 16 herramientas de evaluación. Quite una antes de agregar otra.",
    chooseNoMoreThan100CoursesAt:
      "Seleccione hasta 100 cursos a la vez y copie esta herramienta en otro grupo de cursos.",
    chooseAtLeastOneInstructorCourseBefore:
      "Seleccione al menos un curso donde sea docente antes de duplicar esta herramienta.",
    theCurrentCourseAlreadyHasThisTool: "El curso actual ya tiene esta herramienta. Elija uno o más cursos distintos.",
    canvasCouldNoLongerConfirmYourInstructor:
      "Canvas ya no pudo confirmar su acceso como docente a uno o más cursos seleccionados. Actualice la lista e inténtelo de nuevo.",
    thisExamToolIsNoLongerSaved:
      "Esta herramienta de evaluación ya no está guardada en el curso. Actualice la configuración e inténtelo de nuevo.",
    anotherCourseUpdateIsStillInProgress:
      "Se está realizando otra actualización del curso. Espere un momento, actualice el curso e inténtelo de nuevo.",
    theCourseUpdateCouldNotBeConfirmed:
      "No se pudo confirmar la actualización del curso. Actualice el curso y verifique la configuración vigente.",
    enterTheCanvasCourseIDExactlyAs:
      "Ingrese el ID del curso de Canvas tal como aparece antes de iniciar el restablecimiento.",
    canvasCouldNotDisableEveryAssessmentCourse:
      "Canvas no pudo desactivar todas las evaluaciones. Se conservaron los registros del curso. Actualice el curso e inténtelo de nuevo.",
    anAssessmentUpdateIsStillInProgress:
      "Se está actualizando una evaluación. Espere a que termine, actualice el curso y reintente el restablecimiento.",
    theResetCouldNotBeConfirmedIt:
      "No se pudo confirmar el restablecimiento. Es posible que haya finalizado. Actualice el curso y verifique los códigos de acceso de las evaluaciones en Canvas antes de reintentarlo.",
    weCouldNotReachTheSafeOnline:
      "No se pudo acceder al servicio de Safe Online Exam. Revise su conexión e inténtelo de nuevo.",
    yourCanvasSessionCannotCompleteThisAction:
      "Su sesión de Canvas no permite completar esta acción. Vuelva a abrir la herramienta desde Canvas e inténtelo de nuevo.",
    theRequestedItemIsNoLongerAvailable:
      "El elemento solicitado ya no está disponible. Actualice la página e inténtelo de nuevo.",
    thisChangeCouldNotBeAppliedBecause:
      "No se pudo aplicar el cambio porque debe revisar la configuración actual. Actualice la página, revise la configuración e inténtelo de nuevo.",
    tooManyRequestsWereMadeInA:
      "Se realizaron demasiadas solicitudes en poco tiempo. Espere un momento e inténtelo de nuevo.",
    theSafeOnlineExamServiceCouldNot:
      "El servicio de Safe Online Exam no pudo completar la solicitud. Vuelva a intentarlo en un momento. Si el problema persiste, contacte al administrador.",
    valueCheckYourConnectionAndTryAgain: "{value}. Revise su conexión e inténtelo de nuevo.",
    canvasNeedsToBeReconnectedBeforeThisCourseCanBeUpdated:
      "Debe volver a conectarse con Canvas antes de actualizar este curso.",
    reconnectCanvas: "Volver a conectar con Canvas",
    canvasAcceptedYourConnectionButBlockedThis:
      "Canvas aceptó la conexión pero bloqueó la actualización. Un administrador de Canvas debe confirmar los permisos de la clave de desarrollador.",
    openSetupGuide: "Abrir guía de configuración",
    yourCanvasConnectionNeedsToBeRenewed:
      "Debe renovar la conexión con Canvas para que Safe Online Exam pueda abrir este cuestionario.",
    canvasCouldNotVerifyTheConnectionRight:
      "Canvas no pudo verificar la conexión en este momento. Inténtelo de nuevo o vuelva a Canvas y conéctese más tarde.",
    canvasAvailabilityCouldNotBeVerifiedWait:
      "No se pudo verificar la disponibilidad en Canvas. Espere un momento, vuelva a Canvas e inténtelo de nuevo."
  },
  detector: {
    theQuizPageCouldNotBeIdentified:
      "No se pudo identificar la página del cuestionario. Vuelva a cargarlo desde Safe Online Exam o solicite ayuda al docente.",
    safeOnlineExamCouldNotVerifyThis:
      "Safe Online Exam no pudo verificar la configuración del cuestionario. Vuelva a cargarlo desde Safe Online Exam o solicite ayuda al docente.",
    theQuizAccessCodeCouldNotBe:
      "No se pudo obtener el código de acceso del cuestionario. Vuelva a cargarlo en SEB o solicite ayuda al docente.",
    theQuizAccessCodeCouldNotBeYourInstructorForHelp:
      "No se pudo obtener el código de acceso del cuestionario. Revise su conexión, vuelva a cargar el cuestionario en SEB o solicite ayuda al docente.",
    safeOnlineExamCouldNotReadThe:
      "Safe Online Exam no pudo leer la Config Key de este cuestionario. Vuelva a abrirlo desde Canvas mediante el enlace de Safe Online Exam.",
    safeOnlineExamCouldNotVerifyThisThroughSafeOnlineExam:
      "Safe Online Exam no pudo verificar la configuración del cuestionario porque falló la solicitud de verificación. Revise su conexión y vuelva a cargar el cuestionario desde Safe Online Exam.",
    thisSafeOnlineExamConfigurationCouldNot:
      "No se pudo verificar esta configuración de Safe Online Exam. Puede estar desactualizada, ser incorrecta o haberse modificado. Vuelva a abrir el cuestionario desde Canvas mediante el enlace de Safe Online Exam.",
    yourCanvasConnectionHasExpiredReturnTo:
      "La conexión con Canvas caducó. Vuelva a Canvas, reconecte Safe Online Exam y abra de nuevo este cuestionario.",
    theCanvasSubmitButtonCouldNotBe:
      "No se pudo activar el botón «Entregar evaluación» de Canvas. Inténtelo de nuevo o vuelva a cargar el cuestionario desde Safe Online Exam.",
    theAccessCodeWasEnteredButCanvas:
      "Se ingresó el código de acceso, pero Canvas no mostró el botón de inicio. Inténtelo de nuevo o vuelva a cargar el cuestionario desde Safe Online Exam.",
    safeOnlineExamCouldNotLocateIts:
      "Safe Online Exam no pudo localizar su instalación en el curso de Canvas. Actualice la página o solicite ayuda al docente o al administrador de Canvas.",
    openSafeExamBrowser: "Abrir Safe Exam Browser",
    safeOnlineExamNeedsAttention: "Safe Online Exam requiere atención",
    viewQuizPage: "Ver página del cuestionario",
    reloadPage: "Volver a cargar la página",
    examTools: "Herramientas de evaluación",
    dragToMoveExamTools: "Arrastre para mover las herramientas de evaluación",
    valueAvailable: "Disponibles: {value}",
    moveToolsToTheBestAvailableCorner: "Mover las herramientas a la esquina más adecuada",
    collapseTools: "Contraer herramientas",
    collapseExamTools: "Contraer herramientas de evaluación",
    expandTools: "Expandir herramientas",
    expandExamTools: "Expandir herramientas de evaluación",
    openValue: "Abrir {value}",
    somethingWentWrong: "Ocurrió un error",
    success: "Operación exitosa",
    preparingYourQuiz: "Preparando el cuestionario",
    theAccessCodeCouldNotBeEntered:
      "No se pudo ingresar automáticamente el código de acceso. Vuelva a cargar el cuestionario desde Safe Online Exam o solicite ayuda al docente.",
    enteringYourQuizNow: "Ingresando al cuestionario.",
    enteringTheAccessCodeAutomatically: "Ingresando automáticamente el código de acceso.",
    tryAgain: "Volver a intentar",
    theCanvasAccessCodeFieldCouldNot:
      "No se encontró el campo de código de acceso de Canvas. Vuelva a cargar el cuestionario en SEB o solicite ayuda al docente.",
    weCouldNotConfirmYourSubmission: "No se pudo confirmar la entrega",
    safeExamBrowserIsStillOpenDo:
      "Safe Exam Browser sigue abierto. No vuelva a entregar la evaluación. Regrese al cuestionario y solicite ayuda al supervisor o al docente.",
    returnToQuiz: "Volver al cuestionario",
    submittingYourQuiz: "Entregando la evaluación",
    waitingForCanvasToConfirmYourSubmission:
      "Esperando que Canvas confirme la entrega. Safe Exam Browser se cerrará automáticamente al finalizar.",
    pleaseWaitWhileYourAnswersAreSent:
      "Espere mientras se envían sus respuestas a Canvas. No cierre Safe Exam Browser.",
    submissionNotConfirmedYet: "Entrega aún sin confirmar",
    safeExamBrowserIsStillOpenReturn:
      "Safe Exam Browser sigue abierto. Vuelva al cuestionario para revisar si hay un mensaje de Canvas y repita la entrega si es necesario.",
    working: "Procesando",
    brand: "Safe Online Exam",
    openAssessment: "Abra esta evaluación en Safe Exam Browser.",
    openOrReview: "Abra esta evaluación en Safe Exam Browser o permanezca aquí para revisar intentos anteriores."
  },
  pages: {
    authorizeSchool:
      "Autorice el acceso a Canvas para que el panel institucional pueda identificar cursos y ejecutar las acciones de recuperación aprobadas.",
    authorizeCourse:
      "Autorice el acceso a Canvas para que esta herramienta pueda leer cuestionarios y definir códigos de acceso.",
    openCanvasAuthorizationFromTheSafeOnlineExamTool:
      "Abra la autorización de Canvas desde la herramienta Safe Online Exam.",
    safeOnlineExam: "Safe Online Exam",
    launchFromCanvas: "Iniciar desde Canvas",
    thisToolIsAvailableThroughCanvasOpen:
      "Esta herramienta está disponible en Canvas. Abra el curso en Canvas e inicie Safe Online Exam desde el enlace LTI configurado.",
    safeOnlineExamSetup: "Configuración de Safe Online Exam",
    ltiLaunchError: "Error de lanzamiento LTI",
    canvasCouldNotCompleteThisLaunchReturn:
      "Canvas no pudo completar el inicio. Vuelva al curso y abra Safe Online Exam de nuevo. Si el problema persiste, pida al administrador de Canvas que verifique la instalación de la aplicación.",
    canvasDidNotProvideAnLTIId: "Canvas no proporcionó el id_token de LTI.",
    invalidLTILaunch: "Lanzamiento LTI no válido",
    invalidLaunchEnvelope: "Datos de lanzamiento no válidos.",
    deepLinkingRemoved: "Se eliminó Deep Linking",
    useTheSafeOnlineExamCourseNavigation:
      "Use la aplicación Safe Online Exam de la navegación del curso para gestionar los requisitos de las evaluaciones seguras.",
    ltiLaunch: "Lanzamiento LTI",
    launchReceived: "Lanzamiento recibido",
    yourCanvasRoleIsNotAuthorizedFor: "Su rol en Canvas no tiene autorización para usar esta herramienta.",
    canvasConfigurationError: "Error de configuración de Canvas",
    canvasDidNotProvideTheRequiredSigned:
      "Canvas no proporcionó la identidad firmada del usuario requerida. Pida al administrador de Canvas que actualice la configuración de la clave de desarrollador LTI de esta herramienta y vuelva a abrirla desde Canvas.",
    forbidden: "Acceso denegado",
    reopenThisToolFromCanvasCourseNavigation:
      "Vuelva a abrir esta herramienta desde la navegación del curso en Canvas.",
    theLaunchIdentityDoesNotMatchThis: "La identidad del lanzamiento no coincide con esta sesión.",
    canvasAdministratorAuthorizationRequired: "Se requiere autorización del administrador de Canvas",
    safeOnlineExamAdministration: "Administración de Safe Online Exam",
    ltiLoginError: "Error de inicio de sesión LTI",
    canvasDidNotProvideTheRequiredOIDC:
      "Canvas no proporcionó los parámetros requeridos para el inicio de sesión OIDC.",
    invalidLTIPlatformOrTarget: "Plataforma o destino LTI no válido.",
    canvasAuthorizationRequired: "Se requiere autorización de Canvas",
    launchThisToolFromACanvasCourse: "Inicie esta herramienta desde un curso de Canvas.",
    courseUpdateInProgress: "Actualización del curso en proceso",
    safeOnlineExamIsFinishingAnotherUpdate:
      "Safe Online Exam está finalizando otra actualización de este curso. Su sesión verificada de Canvas sigue activa.",
    tryAgain: "Volver a intentar",
    canvasLaunchRequired: "Se requiere iniciar desde Canvas",
    pleaseReopenThisAssessmentFromCanvas: "Vuelva a abrir esta evaluación desde Canvas.",
    safeOnlineExamRequired: "Se requiere Safe Online Exam",
    connectCanvas: "Conectar con Canvas",
    canvasAuthorizationError: "Error de autorización de Canvas",
    canvasConnected: "Conexión con Canvas establecida",
    safeExamBrowserRequired: "Se requiere Safe Exam Browser",
    openingYourQuiz: "Abriendo el cuestionario",
    reopenThisQuizFromCanvas: "Vuelva a abrir este cuestionario desde Canvas",
    safeOnlineExamSetupCheck: "Comprobación de configuración de Safe Online Exam",
    safeExamBrowserClosing: "Cerrando Safe Exam Browser",
    openingSafeExamBrowser: "Abriendo Safe Exam Browser",
    returnToYourCanvasCourseAndSelect: "Vuelva al curso en Canvas y seleccione el cuestionario para iniciar de nuevo.",
    exitLinkUnavailable: "Enlace de salida no disponible",
    exitUnavailableHeading: "Enlace de salida no disponible",
    returnToTheSubmittedAssessmentResultsPage:
      "Vuelva a la página de resultados de la evaluación entregada o solicite ayuda al supervisor.",
    quizCompleted: "Cuestionario finalizado",
    useSafeOnlineExamToQuit: "Use Safe Online Exam para salir",
    automaticQuitIsUnavailable: "Salida automática no disponible",
    useSafeExamBrowserSNativeQuit:
      "Use el comando de salida de Safe Exam Browser y la contraseña de salida proporcionada por el supervisor.",
    pleaseLaunchThisAssessmentFromCanvas: "Inicie esta evaluación desde Canvas.",
    pleaseOpenThisAssessmentFromCanvasBefore: "Abra esta evaluación desde Canvas antes de usar Safe Online Exam.",
    launchContentNotFound: "No se encontró el contenido de inicio",
    launchNotFoundHeading: "No se encontró el contenido de inicio",
    thisAssessmentIsNotInTheLaunched: "Esta evaluación no pertenece al curso abierto en Canvas.",
    assessmentNotAvailable: "Evaluación no disponible",
    canvasIsNotCurrentlyMakingThisAssessment: "Canvas aún no ofrece esta evaluación para su cuenta.",
    ifItWasJustPublishedRefreshCanvas:
      "Si acaba de publicarse, actualice Canvas y vuelva a intentarlo en unos segundos. De lo contrario, pida al docente que revise la publicación, las fechas de disponibilidad y las asignaciones diferenciadas.",
    reconnectCanvas: "Volver a conectar con Canvas",
    canvasConnectionIsRequired: "Se requiere conexión con Canvas.",
    returnToCanvasReconnectSafeOnlineExam:
      "Vuelva a Canvas, reconecte Safe Online Exam e inicie esta evaluación de nuevo.",
    canvasAvailabilityUnverified: "Disponibilidad en Canvas sin verificar",
    canvasAvailabilityCouldNotBeVerified: "No se pudo verificar la disponibilidad en Canvas.",
    waitAMomentReturnToCanvasAnd: "Espere un momento, vuelva a Canvas e inténtelo de nuevo.",
    loading: "Cargando Safe Online Exam",
    video: "Video de YouTube",
    tooManyLTILaunchAttempts: "Demasiados intentos de lanzamiento LTI",
    tooManyLTILoginRequests: "Demasiadas solicitudes de inicio de sesión LTI",
    canvasRejectedTheSavedAuthorizationReauthorizeCanvasAccessTo:
      "Canvas rechazó la autorización guardada. Vuelva a autorizar el acceso a Canvas para continuar.",
    classicQuiz: "Cuestionario clásico",
    newQuiz: "Cuestionario nuevo",
    canvasQuiz: "Cuestionario de Canvas",
    aValidatedCanvasLaunchIsRequired: "Se requiere un lanzamiento validado desde Canvas",
    instructorAccessIsRequired: "Se requiere acceso de docente",
    aValidatedCanvasSessionIsRequired: "Se requiere una sesión validada de Canvas",
    oauthIdentityDoesNotMatchTheValidatedCanvasLaunch:
      "La identidad de OAuth no coincide con el lanzamiento validado de Canvas",
    studentAccessIsRequired: "Se requiere acceso de estudiante",
    rootAccountAdministratorAccessIsRequired: "Se requiere acceso de administrador de la cuenta raíz",
    canvasAPIOAuthClientIdIsNotConfigured: "No se ha configurado el ID del cliente OAuth de la API de Canvas",
    launchThisAssessmentFromCanvasBeforeDownloadingItsSafe:
      "Inicie esta evaluación desde Canvas antes de descargar su configuración de Safe Online Exam.",
    assessmentNotFound: "No se encontró la evaluación",
    tooManyConfigurationRequests: "Demasiadas solicitudes de configuración",
    invalidOrExpiredConfigurationGrant: "Permiso de configuración no válido o caducado",
    canvasLearnerAvailabilityExpiredReturnToCanvasAndReopen:
      "Caducó la disponibilidad para el estudiante en Canvas. Vuelva a Canvas y abra de nuevo la evaluación.",
    canvasConnectionIsNoLongerAvailableReopenSafeOnline:
      "La conexión con Canvas ya no está disponible. Vuelva a abrir Safe Online Exam desde Canvas para continuar.",
    canvasSessionCreationIsTemporarilyUnavailableReturnToCanvas:
      "Por el momento no se pueden crear sesiones de Canvas. Vuelva a Canvas e inténtelo de nuevo.",
    unableToGenerateThisSafeOnlineExamConfigurationAsk:
      "No se pudo generar esta configuración de Safe Online Exam. Pida al docente que verifique la configuración del cuestionario.",
    safeOnlineExamConfigurationEncryptionCertificateIsNotConfigured:
      "No se ha definido el certificado de cifrado de la configuración de Safe Online Exam",
    tooManySetupCheckConfigurationRequests: "Demasiadas solicitudes de configuración para la comprobación",
    unableToGenerateTheSafeOnlineExamSetupCheck: "No se pudo generar la configuración de prueba de Safe Online Exam.",
    launchThisAssessmentFromCanvas: "Inicie esta evaluación desde Canvas.",
    videoNotFound: "No se encontró el video",
    safeOnlineExamIsNotFullyConfiguredForThis:
      "Falta completar la configuración de Safe Online Exam para esta evaluación",
    safeOnlineExamConfigurationChangedWhileThisLaunchWas:
      "La configuración de Safe Online Exam cambió mientras se preparaba este inicio",
    thisLaunchLinkHasExpiredOrAlreadyBeenUsed: "Este enlace de inicio caducó o ya se utilizó.",
    canvasSigningKeyError: "Error de clave de firma de Canvas",
    canvasLaunchCookieBlocked: "Cookie de inicio de Canvas bloqueada",
    canvasAdministratorLaunchConfigurationError: "Error de configuración del lanzamiento de administrador de Canvas",
    canvasRootAdministratorRequired: "Se requiere un administrador de la cuenta raíz de Canvas",
    canvasAdministratorRoleRequired: "Se requiere el rol de administrador de Canvas",
    canvasLTIPlacementConfigurationError: "Error de configuración de la ubicación LTI en Canvas",
    ltiDeploymentConfigurationRequired: "Se requiere configurar la implementación LTI",
    canvasContentUnavailable: "Contenido de Canvas no disponible",
    canvasSignedThisLaunchWithAnRSAKeySmaller:
      "Canvas firmó este lanzamiento con una clave RSA de menos de 2048 bits y la herramienta lo rechazó.",
    aCanvasAdministratorMustRotateThePlatformLTISigning:
      "Un administrador de Canvas debe renovar las claves de firma LTI de la plataforma, reiniciar el servicio web de Canvas y volver a abrir la herramienta para generar otro lanzamiento. Mantenga los requisitos de verificación de firma de la herramienta.",
    theBrowserDidNotReturnTheShortLivedSecurity:
      "El navegador no devolvió la cookie de seguridad de corta duración creada cuando Canvas abrió esta herramienta.",
    closeOtherLaunchOrAuthorizationWindowsReturnToYour:
      "Cierre las demás ventanas de inicio o autorización, vuelva al curso en Canvas y abra la herramienta en el mismo navegador. Si el problema persiste, abra Canvas en una ventana completa del navegador y permita las cookies de Canvas y de esta herramienta.",
    canvasDidNotProvideTheSignedAccountIdentifiersRequired:
      "Canvas no proporcionó los identificadores de cuenta firmados que requiere el panel de administración.",
    refreshTheLTIDeveloperKeyFromThisServiceS:
      "Actualice la clave de desarrollador LTI desde la configuración vigente de este servicio en ",
    confirmTheAppIsInstalledAtTheRootAccount:
      ", confirme que la aplicación esté instalada en la cuenta raíz y vuelva a abrir la herramienta.",
    thisLaunchWasNotSignedByCanvasAsA:
      "Canvas no firmó este lanzamiento con la identidad de un administrador de la cuenta raíz.",
    signInDirectlyAsAnAdministratorAssignedAtThe:
      "Inicie sesión directamente como administrador de la cuenta raíz. Evite iniciar la herramienta en nombre de otro usuario o desde una cuenta de administrador de subcuenta.",
    canvasMarkedThisUserAsARootAccountAdministrator:
      "Canvas identificó a este usuario como administrador de la cuenta raíz, pero omitió el rol estándar de administrador firmado en el lanzamiento LTI.",
    confirmTheUserIsAssignedAnAdministratorRoleIn:
      "Confirme que el usuario tenga asignado un rol de administrador en la cuenta raíz y vuelva a abrir la herramienta.",
    theLaunchDidNotIncludeTheContextFieldsRequired:
      "El lanzamiento omitió los campos de contexto requeridos para su ubicación en Canvas.",
    thenReinstallOrRefreshTheRootAccountAppRegistration:
      " y vuelva a instalar o actualizar el registro de la aplicación en la cuenta raíz.",
    theSignedCanvasLaunchCouldNotBeVerifiedReopen:
      "No se pudo verificar el lanzamiento firmado de Canvas. Vuelva a abrir la herramienta desde Canvas.",
    ifThisContinuesAskACanvasAdministratorToCheck:
      "Si el problema persiste, pida al administrador de Canvas que revise el registro de la herramienta, el ID de implementación, el emisor y las claves de firma de la plataforma.",
    canvasLaunchedThisToolWithADeploymentIDThat:
      "Canvas inició esta herramienta con un ID de implementación que el servicio aún no admite.",
    thisUsuallyMeansTheToolWasInstalledInAnother:
      "Esto suele ocurrir cuando se instala la herramienta en otro curso o cuenta de Canvas después de configurar el servicio.",
    forTheCanvasAndServiceAdministrator: "Para el administrador de Canvas y del servicio",
    findTheInstalledExternalAppSCanvas:
      "Busque en Canvas el identificador de la aplicación externa instalada denominado ",
    theCanvasExternalToolsAPIReturnsItForThe:
      ". La API de herramientas externas de Canvas lo devuelve para la aplicación del curso o de la cuenta.",
    addThatIDToTheServiceS: "Agregue ese ID a la lista de valores permitidos del servicio en ",
    allowlistWithoutRemovingExistingIDs: " sin eliminar los ID existentes.",
    deployANewServiceRevisionThenReopenThisTool:
      "Implemente una nueva revisión del servicio y vuelva a abrir esta herramienta desde Canvas.",
    forADeliberateSelfServiceRolloutAnAdministratorMay:
      "Para habilitar de forma deliberada la instalación por autoservicio, el administrador puede configurar ",
    thatAcceptsAnySignedDeploymentFromThisConfiguredCanvas:
      ". Esto permite cualquier implementación firmada con este emisor de Canvas y este ID de cliente configurados.",
    canvasAuthorizationCouldNotBeVerifiedReturnToCanvas:
      "No se pudo verificar la autorización de Canvas. Vuelva a Canvas e inténtelo de nuevo."
  }
} satisfies typeof en;
