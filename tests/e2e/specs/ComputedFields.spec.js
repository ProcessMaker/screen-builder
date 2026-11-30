describe("Computed fields", { testIsolation: true }, () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  function assertPreviewDataStable(expectedData) {
    cy.get("#screen-builder-container").should(($div) => {
      const data = JSON.parse(JSON.stringify($div[0].__vue__.previewData));
      expect(data).to.eql(expectedData);
    });
  }

  function setupConsoleStubs(stubs) {
    cy.visit("/", {
      onBeforeLoad(win) {
        Object.entries(stubs).forEach(([method, alias]) => {
          cy.stub(win.console, method).as(alias);
        });
      }
    });
  }

  function loadAndPreview(jsonFile) {
    cy.loadFromJson(jsonFile, 0);
    cy.get("[data-cy=mode-preview]").click();
    cy.get("[data-cy=preview-content]").should("be.visible");
  }

  it("Make sure new rows can be added to the loop, even with a javascript-driven computed field", () => {
    cy.visit("/");
    cy.loadFromJson("FOUR-5139.json", 0);

    // Step 1: Enter preview mode
    cy.get("[data-cy=mode-preview]").click();

    // Step : Add three inputs input in loop
    cy.get("[data-cy=loop-loop_1-add]").click();
    cy.get("[data-cy=loop-loop_1-add]").click();
    cy.get("[data-cy=loop-loop_1-add]").click();
    cy.get("[data-cy=screen-field-form_input_1]").should("have.length", 3);

    cy.get("[data-cy=screen-field-form_input_1]")
      .first()
      .clear()
      .type("First input")
      .blur();
    assertPreviewDataStable({
      loop_1: [
        {
          form_input_1: "First input"
        },
        {
          form_input_1: ""
        },
        {
          form_input_1: ""
        }
      ]
    });
  });

  it("Make sure that calc log was displayed with success result", () => {
    setupConsoleStubs({ log: "consoleLog", error: "consoleError" });
    loadAndPreview("FOUR-5139.json");
    cy.get("@consoleLog").should(
      "be.calledWith",
      '%c✅ %cCalc "loop_1" has %cRUN'
    );
  });

  it("Make sure that calc log was displayed with ERROR result", () => {
    setupConsoleStubs({ log: "consoleLog", groupCollapsed: "groupCollapsed" });
    loadAndPreview("FOUR-5139-calcError.json");
    cy.get("@groupCollapsed").should(
      "be.calledWith",
      '%c❌ %cCalc "loop_1" has %cFAILED'
    );
  });

  it("CRUD of computed fields", () => {
    cy.visit("/");

    // Create a calculated property
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("form_input_1 = form_input_2 ^ 2");
    cy.get('[data-cy="calcs-switch-formula"]').click();
    cy.get('[data-cy="calcs-property-formula"]')
      .clear()
      .type("pow(form_input_2, 2)");
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-table"]').should("contain.text", "form_input_1");
    cy.get('[data-cy="calcs-modal"] .close').click();
    cy.get('[data-cy="calcs-modal"]').should("not.be.visible");

    // Edit the created calculated property
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-table-edit"]:first').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_2");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("form_input_2 = form_input_1 * 100");
    cy.get('[data-cy="calcs-switch-formula"]').click();
    cy.get('[data-cy="calcs-property-formula"]')
      .clear()
      .type("form_input_1 * 100");
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-table"]').should("contain.text", "form_input_2");
    cy.get('[data-cy="calcs-modal"] .close').click();
    cy.get('[data-cy="calcs-modal"]').should("not.be.visible");

    // Delete the created calculated property
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-table-remove"]:first').click();
    cy.get('[data-cy="calcs-table"]').should(
      "not.contain.text",
      "form_input_2 = form_input_1 * 100"
    );
    cy.get('[data-cy="calcs-modal"] .close').click();
  });
  it("Create duplicated properties", () => {
    cy.visit("/");
    // Create a calculated property
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("form_input_1 = form_input_2 ^ 2");
    cy.get('[data-cy="calcs-switch-formula"]').click();
    cy.get('[data-cy="calcs-property-formula"]')
      .clear()
      .type("pow(form_input_2, 2)");
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-table"]').should("contain.text", "form_input_1");
    cy.get('[data-cy="calcs-modal"] .close').click();

    // Create a duplicated calculated property
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("form_input_1 = form_input_2 ^ 2");
    cy.get('[data-cy="calcs-switch-formula"]').click();
    cy.get('[data-cy="calcs-property-formula"]')
      .clear()
      .type("pow(form_input_2, 2)");
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-modal"]').should(
      "contain.text",
      "Property already exists"
    );
  });
  it("Create a javascript computed field", () => {
    cy.visit("/");
    cy.openAcordeon("collapse-2");
    // Add an input field
    cy.get("[data-cy=controls-FormInput]").drag("[data-cy=screen-drop-zone]", {
      position: "bottom"
    });
    // Add a second input field
    cy.get("[data-cy=controls-FormInput]").drag(
      "[data-cy=screen-element-container]",
      { position: "bottom" }
    );

    cy.get("[data-cy=screen-element-container]").eq(0).click();
    cy.get("[data-cy=screen-element-container]").eq(1).click();

    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("form_input_1 is the upper case of form_input_2");
    cy.get('[data-cy="calcs-switch-javascript"]').click();
    cy.setVueComponentValue(
      '[data-cy="calcs-property-javascript"]',
      "return String(this.form_input_2).toUpperCase();"
    );
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-modal"] .close').click();
    cy.get('[data-cy="calcs-modal"]').should("not.be.visible");
    cy.get("[data-cy=mode-preview]").click();

    cy.get("[data-cy=preview-content] [name=form_input_2]")
      .clear()
      .type("name")
      .blur();

    // Assertion: Check the form_input_1 is the upper case of form_input_2
    cy.get("[data-cy=preview-content] [name=form_input_1]").should(
      "have.value",
      "NAME"
    );
    assertPreviewDataStable({
      form_input_1: "NAME",
      form_input_2: "name"
    });
  });

  it("Create a computed field with formula", () => {
    cy.visit("/");
    cy.openAcordeon("collapse-2");
    // Add an input field
    cy.get("[data-cy=controls-FormInput]").drag("[data-cy=screen-drop-zone]", {
      position: "bottom"
    });
    // Add a second input field
    cy.get("[data-cy=controls-FormInput]").drag(
      "[data-cy=screen-element-container]",
      { position: "bottom" }
    );

    cy.get("[data-cy=screen-element-container]").eq(0).click();
    cy.setMultiselect("[data-cy=inspector-dataFormat]", "Integer");
    cy.get("[data-cy=screen-element-container]").eq(1).click();
    cy.setMultiselect("[data-cy=inspector-dataFormat]", "Integer");

    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("form_input_1 = form_input_2 ^ 2");
    cy.get('[data-cy="calcs-switch-formula"]').click();
    cy.get('[data-cy="calcs-property-formula"]')
      .clear()
      .type("pow(form_input_2, 2)");
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-modal"] .close').click();
    cy.get("[data-cy=mode-preview]").click();

    cy.get("[data-cy=preview-content] [name=form_input_2]")
      .clear()
      .type("4")
      .blur();

    // Assertion: Check the form_input_1 is the upper case of form_input_2
    cy.get("[data-cy=preview-content] [name=form_input_1]").should(
      "have.value",
      "16"
    );
    assertPreviewDataStable({
      form_input_1: 16,
      form_input_2: 4
    });
  });

  it("Focuses the first field that has an error", () => {
    cy.visit("/");
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]').clear().type("form_input_1");
    cy.get('[data-cy="calcs-button-save"]').click();

    cy.focused().should("have.attr", "data-cy", "calcs-property-description");

    cy.get('[data-cy="calcs-property-description"]').clear().type("something");
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-switch-javascript"]').click();
    cy.get('[data-cy="calcs-button-save"]').click();

    cy.focused().should("have.attr", "class", "inputarea"); // Monaco should be focused
  });
  it("Make sure that test calc was not bypassed ", () => {
    cy.visit("/");
    cy.loadFromJson("byPassFalse.json", 0);

    // Enter preview mode
    cy.get("[data-cy=mode-preview]").click();
    cy.get('[data-cy="screen-field-test"]').should(
      "contain.value",
      "Hello World"
    );
  });
  it("Make sure that test calc was bypassed ", () => {
    cy.visit("/");
    cy.loadFromJson("byPassTrue.json", 0);

    // Enter preview mode
    cy.get("[data-cy=mode-preview]").click();
    cy.get('[data-cy="screen-field-test"]').should(
      "not.contain.value",
      "Hello World"
    );
  });

  it("Normalizes new Date() in javascript computed field for Date Picker without infinite loop", () => {
    setupConsoleStubs({ log: "consoleLog" });
    cy.openAcordeon("collapse-2");

    // Add a Date Picker without configuring dataFormat (reproduces ticket screen)
    cy.get("[data-cy=controls-FormDatePicker]").drag(
      "[data-cy=screen-drop-zone]",
      { position: "bottom" }
    );

    // Create a javascript calculated property returning new Date() for the Date Picker
    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]')
      .clear()
      .type("form_date_picker_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("Current date");
    cy.get('[data-cy="calcs-switch-javascript"]').click();
    cy.setVueComponentValue(
      '[data-cy="calcs-property-javascript"]',
      "return new Date()"
    );
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-modal"] .close').click();
    cy.get('[data-cy="calcs-modal"]').should("not.be.visible");

    // Preview: date is displayed in the field and stored as an ISO string
    cy.get("[data-cy=mode-preview]").click();
    cy.get("[data-cy=preview-content]").should("be.visible");
    cy.get(
      '[data-cy=preview-content] [data-cy="screen-field-form_date_picker_1"] input'
    )
      .invoke("val")
      .should("not.be.empty");
    cy.get("#screen-builder-container").should(($div) => {
      const value = $div[0].__vue__.previewData.form_date_picker_1;
      expect(value).to.be.a("string");
      expect(value).to.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
    });

    // Switch back to Design and add a Line Input and a Submit button
    cy.get("[data-cy=mode-editor]").click();
    cy.get("[data-cy=controls-FormInput]").drag(
      "[data-cy=screen-element-container]",
      { position: "bottom" }
    );
    cy.get("[data-cy=controls-FormButton]")
      .contains("Submit Button")
      .drag("[data-cy=screen-element-container]:last", { position: "bottom" });

    // Return to Preview, interact with the Line Input, and submit the form
    cy.get("[data-cy=mode-preview]").click();
    cy.get("[data-cy=preview-content]").should("be.visible");
    cy.get("[data-cy=preview-content] [name=form_input_1]")
      .clear()
      .type("hello")
      .blur();
    cy.get("[data-cy=preview-content] button.btn-primary").click();

    cy.get(
      '[data-cy=preview-content] [data-cy="screen-field-form_date_picker_1"] input'
    )
      .invoke("val")
      .should("not.be.empty");
    cy.get("#screen-builder-container").should(($div) => {
      const data = $div[0].__vue__.previewData;
      expect(data.form_input_1).to.equal("hello");
      expect(data.form_date_picker_1).to.be.a("string");
      expect(data.form_date_picker_1).to.match(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/
      );
    });

    // Ensure the calculated property did not enter an infinite recalculation loop
    cy.get("@consoleLog").then((stub) => {
      const calcRunCalls = stub
        .getCalls()
        .filter(
          (call) =>
            call.args[0] === '%c✅ %cCalc "form_date_picker_1" has %cRUN'
        );
      expect(calcRunCalls.length).to.be.greaterThan(0);
      expect(calcRunCalls.length).to.be.lessThan(10);
    });
  });

  it("Normalizes new Date() in javascript computed field for Date Picker with Date dataFormat without infinite loop", () => {
    setupConsoleStubs({ log: "consoleLog" });
    cy.openAcordeon("collapse-2");

    cy.get("[data-cy=controls-FormDatePicker]").drag(
      "[data-cy=screen-drop-zone]",
      { position: "bottom" }
    );
    cy.get("[data-cy=screen-element-container]").click();
    cy.setMultiselect("[data-cy=inspector-dataFormat]", "Date");

    cy.get('[data-cy="topbar-calcs"]').click();
    cy.get('[data-cy="calcs-add-property"]').click();
    cy.get('[data-cy="calcs-property-name"]')
      .clear()
      .type("form_date_picker_1");
    cy.get('[data-cy="calcs-property-description"]')
      .clear()
      .type("Current date");
    cy.get('[data-cy="calcs-switch-javascript"]').click();
    cy.setVueComponentValue(
      '[data-cy="calcs-property-javascript"]',
      "return new Date()"
    );
    cy.get('[data-cy="calcs-button-save"]').click();
    cy.get('[data-cy="calcs-modal"] .close').click();
    cy.get('[data-cy="calcs-modal"]').should("not.be.visible");

    cy.get("[data-cy=mode-preview]").click();
    cy.get("[data-cy=preview-content]").should("be.visible");
    cy.get(
      '[data-cy=preview-content] [data-cy="screen-field-form_date_picker_1"] input'
    )
      .invoke("val")
      .should("not.be.empty");

    cy.get("@consoleLog").then((stub) => {
      const calcRunCalls = stub
        .getCalls()
        .filter(
          (call) =>
            call.args[0] === '%c✅ %cCalc "form_date_picker_1" has %cRUN'
        );
      expect(calcRunCalls.length).to.be.greaterThan(0);
      expect(calcRunCalls.length).to.be.lessThan(10);
    });
  });
});
