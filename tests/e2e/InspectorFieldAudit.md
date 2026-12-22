# Inspector field audit — cada control / cada propiedad

Auditoría manual + CDP en `http://127.0.0.1:5173/` (Vue 3).  
**223** propiedades de inspector en **27** controles de paleta.

## Cómo repetir la auditoría

1. `npm run dev`
2. Abrir el builder, consola del navegador (o CDP).
3. Pegar y ejecutar el bloque que guarda `window.__inspectorAudit` (el agente lo ejecutó vía CDP tras recargar con HMR).

Criterios por propiedad:

| Check | Descripción |
|-------|-------------|
| **DOM** | Existe `[data-cy="inspector-<field>"]` en la columna inspector (wrapper). |
| **Bind** (solo `FormInput` / `FormTextArea` / `text`) | `config[field]` ↔ input de texto bidireccional. |
| **Bind n/a** | Multiselect, color, validación, Monaco, etc. — revisar manualmente o con spec Cypress. |

## Correcciones aplicadas (Vue 3)

- Inspector: `@input` + `@update:model-value` → `onInspectorFieldUpdate` (widgets que solo emitían `input`).
- `data-cy` en el wrapper `.inspector-field` (no solo en hijos con `inheritAttrs: false`).
- Alias `default-value-editor` → `defaultValueEditor`.
- `device-visibility.vue`: emite el objeto `settings` (antes reemitía `value` stale).
- `default-value-editor.vue`: `modelValue` + `update:modelValue`.
- `page-select.vue`, `multiple-uploads-checkbox.vue`, `required-checkbox.vue`: `modelValue`.

## Resumen (última corrida)

| Métrica | Valor |
|---------|------:|
| Controles | 27 |
| Propiedades totales | 223 |
| DOM OK | 217 |
| Bind texto OK | 118 |
| Pendientes / revisar | ver tabla |

### Por control

| Control | # props | Problemas detectados |
|---------|--------:|----------------------|
| Rich Text (`FormHtmlViewer`) | 5 | — |
| Line Input (`FormInput`) | 18 | — |
| Textarea | 16 | — |
| Select List | 15 | — |
| Checkbox | 14 | — |
| Date Picker | 17 | — |
| Page Navigation (`FormButton`) | 8 | `eventData` (PageSelect) — re-test tras fix |
| Multicolumn / Table | 6 | — |
| Loop | 4 | — |
| Dynamic Panel | 4 | — |
| Record List | 13 | `form` (PageSelect) — re-test |
| Image | 8 | `imageName` (ImageVariable); `height`/`width` numéricos |
| User Avatar | 5 | `height`/`width` numéricos |
| Submit Button | 15 | — |
| Nested Screen | 4 | — |
| File Upload | 10 | `multipleUpload`, `validation` — re-test tras fix checkboxes |
| File Download | 7 | — |
| Bootstrap Component | 8 | — |
| Bootstrap Wrapper | 8 | `form` (PageSelect) — re-test |
| List Table | 4 | — |
| Analytics Chart | 4 | — |
| Link URL | 7 | — |
| Clipboard | 3 | — |
| Collection Record Control | 6 | — |
| Collection Record View | 5 | — |
| Case Progress Bar | 3 | — |
| Vue component Editor | 6 | — |

### Propiedades comunes (Line Input y similares)

Variable: `name`, `label`, `dataFormat`, `dataMask`, `validation`, `readonly`, `placeholder`, `helper`  
Design: `color`, `bgcolor`, `toggle` (checkbox)  
Advanced: `defaultValue`, `conditionalHide`, `deviceVisibility`, `customFormatter`, `customCssSelector`, `encryptedConfig`, `ariaLabel`, `tabindex`

Select List añade: `options`, reglas de fuente de datos (OptionsList).

## Próximos pasos sugeridos

1. Re-ejecutar auditoría DOM tras HMR (PageSelect / File Upload).
2. `ImageVariable`: enlazar `modelValue` a `imageName` (hoy usa estado interno).
3. Inputs `type="number"`: validar bind con valores numéricos en preview.
4. Casos TestGlobal relacionados: **TG-260–281** (device visibility), **TG-292** (validación inspector).