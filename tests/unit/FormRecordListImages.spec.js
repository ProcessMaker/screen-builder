import {
  collectDataImages,
  isDataImage
} from "../../src/components/renderer/form-record-list-images";

describe("FormRecordList image helpers", () => {
  const signature = "data:image/png;base64,abc123";
  const otherSignature = "data:image/png;base64,def456";

  it("detects data:image strings", () => {
    expect(isDataImage(signature)).toBe(true);
    expect(isDataImage("https://example.com/a.png")).toBe(false);
    expect(isDataImage(null)).toBe(false);
  });

  it("returns a top-level signature string", () => {
    expect(collectDataImages(signature)).toEqual([signature]);
  });

  it("collects signatures nested in loop arrays (record list columns)", () => {
    const loopColumn = [
      { ss2: signature },
      { ss2: otherSignature }
    ];

    expect(collectDataImages(loopColumn)).toEqual([signature, otherSignature]);
  });

  it("collects signatures nested in objects", () => {
    expect(collectDataImages({ ss2: signature, note: "x" })).toEqual([
      signature
    ]);
  });

  it("returns an empty list when there are no images", () => {
    expect(collectDataImages([{ name: "row" }, "plain"])).toEqual([]);
    expect(collectDataImages(null)).toEqual([]);
  });
});
