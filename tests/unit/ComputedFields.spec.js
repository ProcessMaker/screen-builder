import computedFields from "../../src/mixins/computedFields";

describe("computedFields.evaluateExpression", () => {
  const createContext = (data = {}) => ({
    ...computedFields.methods,
    getDataReference: jest.fn(() => data)
  });

  it("normalizes Date returned by javascript calculated properties to an ISO string", () => {
    const context = createContext();
    const expectedIso = "2026-11-30T12:34:56.789Z";

    const response = context.evaluateExpression(
      `return new Date("${expectedIso}");`,
      "javascript"
    );

    expect(response.error).toBeNull();
    expect(typeof response.result).toBe("string");
    expect(response.result).toBe(expectedIso);
  });

  it("normalizes Date returned by expression calculated properties to an ISO string", () => {
    const expectedIso = "2026-11-30T12:34:56.789Z";
    const context = createContext({
      sampleDate: new Date(expectedIso)
    });

    const response = context.evaluateExpression("sampleDate", "expression");

    expect(response.error).toBeNull();
    expect(typeof response.result).toBe("string");
    expect(response.result).toBe(expectedIso);
  });

  it("returns non-Date values from javascript calculated properties unchanged", () => {
    const context = createContext({ firstName: "Ada" });

    const response = context.evaluateExpression(
      "return this.firstName.toUpperCase();",
      "javascript"
    );

    expect(response).toEqual({
      result: "ADA",
      error: null
    });
  });

  it("returns error object when javascript calculated property throws", () => {
    const context = createContext();

    const response = context.evaluateExpression(
      'throw new Error("boom");',
      "javascript"
    );

    expect(response.result).toBeNull();
    expect(response.error).toBeInstanceOf(Error);
    expect(response.error.message).toBe("boom");
  });
});
