# Safe Online Exam en español de Ecuador

La rama `utpl_es` parte de `6fbe84f82d23953f684d2988723383bd71543ef0`
(`v1.2.0-52-g6fbe84f`). El commit `a6e7bea14213e03bf5601671c312ac55c0116ed7`
centraliza los textos en inglés. El siguiente agrega el catálogo ecuatoriano.
Los nombres y contenidos recibidos de Canvas se conservan.

## Imagen y Portainer

Desde la raíz del repositorio, construya una sola imagen con una etiqueta propia.

```sh
docker build -t safe-online-exam:1.2.0-es.1 .
```

En Portainer, abra **Stacks**, elija la pila y edite el servicio de Safe Online Exam
en **Editor**. Use la imagen disponible en el nodo y agregue `APP_LOCALE: es-EC`
al mapa `environment` existente (o `- APP_LOCALE=es-EC` si usa una lista).
Conserve las demás variables, secretos, volúmenes y URL. Seleccione **Update the stack**
para recrear el servicio. Para volver al inglés, quite la variable o use `en`
y actualice la pila con la misma imagen. Un idioma desconocido usa inglés.

Compruebe el atributo `lang` del HTML, la pantalla de conexión y los avisos del
detector al recargar Canvas. En Canvas Test, lance la herramienta por LTI como
docente y estudiante, complete **Conectar con Canvas** y compruebe un cuestionario
clásico y uno nuevo. En Safe Exam Browser real, verifique la apertura del archivo
`.seb`, el código de acceso, la entrega confirmada por Canvas y la salida automática
y manual. Repita en inglés.

## Reaplicar sobre otra versión

Antes de mover la rama, guarde los dos commits originales. Sustituya `vX.Y.Z`
por la etiqueta upstream ya descargada.

```sh
git log -2 --oneline utpl_es
git branch utpl-es-original utpl_es
git switch -c utpl-es-vX.Y.Z vX.Y.Z
git cherry-pick utpl-es-original~1 utpl-es-original
npm run verify
npm run test:e2e
```

Si hay conflictos, resuelva primero la extracción en inglés y después las
traducciones. Use `git add` y `git cherry-pick --continue` en cada paso.
Revise la paridad de claves y parámetros con `test/server/i18n.test.ts`.

En la extracción queda pendiente traducir el valor de `{otherLabel}` en
`src/client/features/instructor/settings-dialog.tsx`. El primer commit debería
usar las etiquetas localizadas de inicio y salida en lugar de los literales
`start` y `exit` al componer los requisitos de contraseña.
