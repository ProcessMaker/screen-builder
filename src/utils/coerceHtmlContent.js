/**
 * Rich text / HTML inspector fields must stay strings.
 * Vue 2-era listeners sometimes assigned the raw DOM Event to config.content.
 */
export function coerceHtmlContent(value) {
  if (value == null) {
    return "";
  }
  if (typeof value === "string") {
    return value;
  }
  if (
    typeof value === "object" &&
    value.target != null &&
    typeof value.target.value === "string"
  ) {
    return value.target.value;
  }
  return "";
}