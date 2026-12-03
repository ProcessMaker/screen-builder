/**
 * Helpers for rendering signature / data-URL images in Record List cells.
 * Loop columns store arrays of objects that embed data:image values; without
 * special handling Vue stringifies them and print dumps the raw base64.
 */

export function isDataImage(value) {
  return typeof value === "string" && value.startsWith("data:image/");
}

/**
 * Recursively collect data:image URLs from strings, arrays, and plain objects.
 * @param {*} value
 * @param {string[]} [images]
 * @returns {string[]}
 */
export function collectDataImages(value, images = []) {
  if (isDataImage(value)) {
    images.push(value);
    return images;
  }

  if (Array.isArray(value)) {
    value.forEach((entry) => collectDataImages(entry, images));
    return images;
  }

  if (value && typeof value === "object") {
    Object.values(value).forEach((entry) => collectDataImages(entry, images));
  }

  return images;
}
