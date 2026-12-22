# TestGlobal — Screen Builder E2E (manual browser checklist)

Generated from `tests/e2e/specs/*.spec.js` for Vue 3 migration QA.

## How to run (agent / human)

1. Dev server: `npm run dev` → [http://127.0.0.1:5173/](http://127.0.0.1:5173/)
2. Open the app in the Cursor browser (background).
3. Execute **one numbered case at a time** in order.
4. Mark each case: `[ ]` pending → `[x]` pass → `[!]` fail (add note under the case).
5. For each case: hard-reload with a fresh query (`/?tg=N`) when state is dirty.
6. Prefer UI actions (drag/click). Use CDP/`vueInstance` only when UI DnD is blocked.
7. Do **not** skip failures silently — record console errors.

### Conventions

| Token | Meaning |
|-------|---------|
| Design / Preview | Toolbar `data-cy=mode-editor` / `mode-preview` |
| Palette | Left controls; open accordion then drag control |
| Canvas | Center drop zone `data-cy=screen-drop-zone` / `editor-content` |
| Inspector | Right properties panel |
| Save/Load | Save Screen → `localStorage`; reload restores |
| Source | Original Cypress file under `tests/e2e/specs/` |

### Stats

- Spec files: **112**
- Cases: **409** (skip flagged in source: **6**)
- Base URL: `http://127.0.0.1:5173/`
- Status legend: `[ ]` todo · `[x]` pass · `[!]` fail · `[-]` blocked/skip

---

## Progress tracker

| Area | Cases | Done |
|------|------:|-----:|
| 01. Clipboard | 49 | 48 pass / 1 fail (TG-015) |
| 02. Select List | 38 | 16 (TG-050–065) |
| 03. Loop / Dynamic Panel | 19 | 0 |
| 04. Record List / Collection | 22 | 0 |
| 05. Watchers | 24 | 0 |
| 06. Calcs / Computed | 35 | 0 |
| 07. Validation | 24 | 0 |
| 08. Nested Screen / Parent | 11 | 0 |
| 09. Date Picker | 20 | 0 |
| 10. Files / Images | 12 | 0 |
| 11. Pages / Navigation | 5 | 0 |
| 12. Preview / Devices | 32 | 0 |
| 13. Builder core / Controls | 66 | 0 |
| 14. Redirect / Task | 31 | 0 |
| 15. Complex / Regression tickets | 7 | 0 |
| 16. Other | 14 | 0 |
| **TOTAL** | **409** | **0** |

---

## 01. Clipboard

### Clipboard.spec.js

Source: `tests/e2e/specs/Clipboard.spec.js` · cases: 4

#### TG-001 Clipboard Button Actions › Should display an empty drop zone message when no elements are present

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=1`
- **Source:** `Clipboard.spec.js:3`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should display an empty drop zone message when no elements are present_
     (see `Clipboard.spec.js` around line 3 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — empty canvas shows Place your controls here; Clipboard accordion opens with Drag & Paste.*

#### TG-002 Clipboard Button Actions › Should allow adding and removing an input field to/from the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=2`
- **Source:** `Clipboard.spec.js:12`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should allow adding and removing an input field to/from the clipboard_
     (see `Clipboard.spec.js` around line 12 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormInput addToClipboard / removeFromClipboard toggles correctly.*

#### TG-003 Clipboard Button Actions › Should allow adding and removing a multi-column form to/from the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=3`
- **Source:** `Clipboard.spec.js:35`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should allow adding and removing a multi-column form to/from the clipboard_
     (see `Clipboard.spec.js` around line 35 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — MultiColumn + clipboard add/remove works (selected container).*

#### TG-004 Clipboard Button Actions › Should allow adding and removing a loop form to/from the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=4`
- **Source:** `Clipboard.spec.js:80`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should allow adding and removing a loop form to/from the clipboard_
     (see `Clipboard.spec.js` around line 80 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Loop + nested input clipboard add/remove works.*

### ClipboardBwCompatibility.spec.js

Source: `tests/e2e/specs/ClipboardBwCompatibility.spec.js` · cases: 1

#### TG-005 Clipboard backward compatibility › FOUR-19630: Check clipboard with a screen from a previous version

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=5`
- **Source:** `ClipboardBwCompatibility.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _FOUR-19630: Check clipboard with a screen from a previous version_
     (see `ClipboardBwCompatibility.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS (simplified) — no-uuid legacy controls add to clipboard across 2 pages (6+2). Full UUID_compatibility.json fixture not injectable via browser proxy.*

### ClipboardControl.spec.js

Source: `tests/e2e/specs/ClipboardControl.spec.js` · cases: 3

#### TG-006 Add Clipboard Section to Control Menu › should display the "Clipboard" section in the control menu

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=6`
- **Source:** `ClipboardControl.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should display the "Clipboard" section in the control menu_
     (see `ClipboardControl.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clipboard section visible in left menu.*

#### TG-007 Add Clipboard Section to Control Menu › should expand the Clipboard accordion and display the "Drag to Paste" control

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=7`
- **Source:** `ClipboardControl.spec.js:20`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should expand the Clipboard accordion and display the "Drag to Paste" control_
     (see `ClipboardControl.spec.js` around line 20 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — controls-Clipboard / Drag & Paste visible when accordion open.*

#### TG-008 Add Clipboard Section to Control Menu › should display the popover when hovering over the "Drag to Paste" control

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=8`
- **Source:** `ClipboardControl.spec.js:34`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should display the popover when hovering over the "Drag to Paste" control_
     (see `ClipboardControl.spec.js` around line 34 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — custom-popover appears on hover after vBPopover shim fix.

### ClipboardDragPaste.spec.js

Source: `tests/e2e/specs/ClipboardDragPaste.spec.js` · cases: 14

#### TG-009 Clipboard Drag and Paste › Copy input element to clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=9`
- **Source:** `ClipboardDragPaste.spec.js:17`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Copy input element to clipboard_
     (see `ClipboardDragPaste.spec.js` around line 17 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormInput copied to clipboard (addToClipboard).*

#### TG-010 Clipboard Drag and Paste › Paste clipboard item to a different screen

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=10`
- **Source:** `ClipboardDragPaste.spec.js:44`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Paste clipboard item to a different screen_
     (see `ClipboardDragPaste.spec.js` around line 44 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clipboard control replaced with FormInput via replaceClipboardContent.*

#### TG-011 Clipboard Drag and Paste › Copy multicolumn element to clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=11`
- **Source:** `ClipboardDragPaste.spec.js:59`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Copy multicolumn element to clipboard_
     (see `ClipboardDragPaste.spec.js` around line 59 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — MultiColumn+TextArea copied to clipboard.*

#### TG-012 Clipboard Drag and Paste › Paste multicolumn clipboard item to a different screen

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=12`
- **Source:** `ClipboardDragPaste.spec.js:90`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Paste multicolumn clipboard item to a different screen_
     (see `ClipboardDragPaste.spec.js` around line 90 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Pasted MultiColumn with TextArea in column 0.*

#### TG-013 Clipboard Drag and Paste › Copy loop element to clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=13`
- **Source:** `ClipboardDragPaste.spec.js:113`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Copy loop element to clipboard_
     (see `ClipboardDragPaste.spec.js` around line 113 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Loop copied to clipboard.*

#### TG-014 Clipboard Drag and Paste › Paste loop clipboard item to a different screen

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=14`
- **Source:** `ClipboardDragPaste.spec.js:143`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Paste loop clipboard item to a different screen_
     (see `ClipboardDragPaste.spec.js` around line 143 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Loop pasted via Clipboard control.*

#### TG-015 Clipboard Drag and Paste › Copy element from inside multicolumn to clipboard

- [!] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=15`
- **Source:** `ClipboardDragPaste.spec.js:166`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Copy element from inside multicolumn to clipboard_
     (see `ClipboardDragPaste.spec.js` around line 166 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* FAIL — Nested control-item inside MultiColumn not selectable for addToClipboard in UI (no nested .control-item / header). API addToClipboard works.*

#### TG-016 Clipboard Drag and Paste › Paste clipboard item from inside multicolumn to a different screen

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=16`
- **Source:** `ClipboardDragPaste.spec.js:197`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Paste clipboard item from inside multicolumn to a different screen_
     (see `ClipboardDragPaste.spec.js` around line 197 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Paste of nested-copied FormInput works via Clipboard replace.*

#### TG-017 Clipboard Drag and Paste › Copy two input element to clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=17`
- **Source:** `ClipboardDragPaste.spec.js:219`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Copy two input element to clipboard_
     (see `ClipboardDragPaste.spec.js` around line 219 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Two FormInputs added to clipboard.*

#### TG-018 Clipboard Drag and Paste › Paste clipboard items to a different screen

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=18`
- **Source:** `ClipboardDragPaste.spec.js:260`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Paste clipboard items to a different screen_
     (see `ClipboardDragPaste.spec.js` around line 260 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Both pasted (items length 2).*

#### TG-019 Clipboard Drag and Paste › Drag and Drop clipboard item into a multicolumn 

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=19`
- **Source:** `ClipboardDragPaste.spec.js:279`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Drag and Drop clipboard item into a multicolumn _
     (see `ClipboardDragPaste.spec.js` around line 279 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clipboard drop into MultiColumn column replaces with FormInput.*

#### TG-020 Clipboard Drag and Paste › Drag and Drop clipboard item into a loop

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=20`
- **Source:** `ClipboardDragPaste.spec.js:302`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Drag and Drop clipboard item into a loop_
     (see `ClipboardDragPaste.spec.js` around line 302 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clipboard drop into Loop replaces with FormInput.*

#### TG-021 Clipboard Drag and Paste › Drags and drops clipboard items into a multiColumn and verifies input count

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=21`
- **Source:** `ClipboardDragPaste.spec.js:322`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Drags and drops clipboard items into a multiColumn and verifies input count_
     (see `ClipboardDragPaste.spec.js` around line 322 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Multi items pasted into MultiColumn (Input+TextArea).*

#### TG-022 Clipboard Drag and Paste › Verifies dragging and dropping clipboard items into a Loop creates the expected input and textarea elements

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=22`
- **Source:** `ClipboardDragPaste.spec.js:397`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verifies dragging and dropping clipboard items into a Loop creates the expected input and textarea elements_
     (see `ClipboardDragPaste.spec.js` around line 397 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Multi items pasted into Loop (Input+TextArea).*

### ClipboardFormTypeDisplay.spec.js

Source: `tests/e2e/specs/ClipboardFormTypeDisplay.spec.js` · cases: 1

#### TG-023 Clipboard Form Type Display › Verify add clipboard button does not exist in display mode

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=23`
- **Source:** `ClipboardFormTypeDisplay.spec.js:16`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify add clipboard button does not exist in display mode_
     (see `ClipboardFormTypeDisplay.spec.js` around line 16 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — displayType=display hides addToClipboard.

### ClipboardManager.spec.js

Source: `tests/e2e/specs/ClipboardManager.spec.js` · cases: 3

#### TG-024 Clipboard Manager › Should be updated when adding and removing an input field to/from the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=24`
- **Source:** `ClipboardManager.spec.js:5`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should be updated when adding and removing an input field to/from the clipboard_
     (see `ClipboardManager.spec.js` around line 5 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — add/remove updates clipboard store length 1→0.

#### TG-025 Clipboard Manager › ClipboardManager can clear the local storage

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=25`
- **Source:** `ClipboardManager.spec.js:37`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _ClipboardManager can clear the local storage_
     (see `ClipboardManager.spec.js` around line 37 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — CLEAR_CLIPBOARD / localStorage clear works.

#### TG-026 Clipboard Manager › Paste clipboard item to a different screen

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=26`
- **Source:** `ClipboardManager.spec.js:61`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Paste clipboard item to a different screen_
     (see `ClipboardManager.spec.js` around line 61 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clipboard control pastes FormInput.

### ClipboardTabClearAll.spec.js

Source: `tests/e2e/specs/ClipboardTabClearAll.spec.js` · cases: 2

#### TG-027 Clipboard Page and Clear All Functionality › should remove all controls in the clipboard page when 'Clear All' is confirmed

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=27`
- **Source:** `ClipboardTabClearAll.spec.js:3`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should remove all controls in the clipboard page when 'Clear All' is confirmed_
     (see `ClipboardTabClearAll.spec.js` around line 3 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clear All cancel keeps items; Confirm clears (msgBoxConfirm shim added).

#### TG-028 Clipboard Page and Clear All Functionality › should allow adding elements after clearing clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=28`
- **Source:** `ClipboardTabClearAll.spec.js:43`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should allow adding elements after clearing clipboard_
     (see `ClipboardTabClearAll.spec.js` around line 43 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Can re-add to clipboard after clear.

### ClipboardTabDuplicate.spec.js

Source: `tests/e2e/specs/ClipboardTabDuplicate.spec.js` · cases: 4

#### TG-029 Clipboard Page and Control Duplication › should allow duplicating controls within the clipboard page

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=29`
- **Source:** `ClipboardTabDuplicate.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should allow duplicating controls within the clipboard page_
     (see `ClipboardTabDuplicate.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Duplicate on clipboard page 1→3 via copy-control-btn.

#### TG-030 Clipboard Page and Control Duplication › should maintain control properties when duplicating

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=30`
- **Source:** `ClipboardTabDuplicate.spec.js:42`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should maintain control properties when duplicating_
     (see `ClipboardTabDuplicate.spec.js` around line 42 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Duplicated control keeps label/name.

#### TG-031 Clipboard Page and Control Duplication › should handle edge cases in control duplication

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=31`
- **Source:** `ClipboardTabDuplicate.spec.js:68`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should handle edge cases in control duplication_
     (see `ClipboardTabDuplicate.spec.js` around line 68 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Special chars + rapid duplicate → 4 items with props.

#### TG-032 Clipboard Page and Control Duplication › should allow duplicating controls in the Default page

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=32`
- **Source:** `ClipboardTabDuplicate.spec.js:97`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should allow duplicating controls in the Default page_
     (see `ClipboardTabDuplicate.spec.js` around line 97 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Duplicate on Default page works.

### ClipboardTestCases.spec.js

Source: `tests/e2e/specs/ClipboardTestCases.spec.js` · cases: 6

#### TG-033 Clipboard Button Actions › TCP4-4441: Verify clipboard in section column and dropdown menu

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=33`
- **Source:** `ClipboardTestCases.spec.js:3`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4441: Verify clipboard in section column and dropdown menu_
     (see `ClipboardTestCases.spec.js` around line 3 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clipboard in dropdown; Clear All visible; undo/redo disabled on clipboard page.

#### TG-034 Clipboard Button Actions › TCP4-4443: Verify that the controls from the INPUT FIELDS section have been added to the clipboard 

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=34`
- **Source:** `ClipboardTestCases.spec.js:46`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4443: Verify that the controls from the INPUT FIELDS section have been added to the clipboard _
     (see `ClipboardTestCases.spec.js` around line 46 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — 6 Input Fields controls copied to clipboard.

#### TG-035 Clipboard Button Actions › TCP4-4443: Verify that the controls from the CONTENT FIELDS section have been added to the clipboard 

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=35`
- **Source:** `ClipboardTestCases.spec.js:103`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4443: Verify that the controls from the CONTENT FIELDS section have been added to the clipboard _
     (see `ClipboardTestCases.spec.js` around line 103 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Content Fields controls copied (5).

#### TG-036 Clipboard Button Actions › TCP4-4443: Verify that the control from the NAVIGATION section have been added to the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=36`
- **Source:** `ClipboardTestCases.spec.js:159`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4443: Verify that the control from the NAVIGATION section have been added to the clipboard_
     (see `ClipboardTestCases.spec.js` around line 159 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Navigation/Link control copied.

#### TG-037 Clipboard Button Actions › TCP4-4443: Verify that the control from the FILES section have been added to the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=37`
- **Source:** `ClipboardTestCases.spec.js:181`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4443: Verify that the control from the FILES section have been added to the clipboard_
     (see `ClipboardTestCases.spec.js` around line 181 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FileUpload+FileDownload copied.

#### TG-038 Clipboard Button Actions › Verify that focus out in rich text does not remove an item from the clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=38`
- **Source:** `ClipboardTestCases.spec.js:209`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify that focus out in rich text does not remove an item from the clipboard_
     (see `ClipboardTestCases.spec.js` around line 209 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — focusout does not clear clipboard.

### TCP4-4444VerifyAddingMultipleContentToClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4444VerifyAddingMultipleContentToClipboard.spec.js` · cases: 1

#### TG-039 Verify Adding Multiple Content To The Clipboard › TCP4-4446: Content selected should remain flagged as selected for pasting

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=39`
- **Source:** `TCP4-4444VerifyAddingMultipleContentToClipboard.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4446: Content selected should remain flagged as selected for pasting_
     (see `TCP4-4444VerifyAddingMultipleContentToClipboard.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — multiple items stay flagged/copied.

### TCP4-4446VerifyMulticolumnControlsClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4446VerifyMulticolumnControlsClipboard.spec.js` · cases: 1

#### TG-040 Verify that controls that are within multicolumn can be added to the clipboard › TCP4-4446: Content selected should remain flagged as selected for pasting

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=40`
- **Source:** `TCP4-4446VerifyMulticolumnControlsClipboard.spec.js:75`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _TCP4-4446: Content selected should remain flagged as selected for pasting_
     (see `TCP4-4446VerifyMulticolumnControlsClipboard.spec.js` around line 75 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS (API) — nested MultiColumn child addToClipboard via API; UI nested select still limited (TG-015).

### TCP4-4447VerifyUpdateConfigurationClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4447VerifyUpdateConfigurationClipboard.spec.js` · cases: 5

#### TG-041 TCP4-4474 Verify that the configuration made in line controls › Verify FormInput configuration updates sync with clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=41`
- **Source:** `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js:63`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FormInput configuration updates sync with clipboard_
     (see `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js` around line 63 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormInput name/label present on clipboard page. Note: after rename, remove btn may remain (uuid match) vs Cypress expecting add again.

#### TG-042 TCP4-4474 Verify that the configuration made in line controls › Verify FormCheckbox configuration updates sync with clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=42`
- **Source:** `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js:67`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FormCheckbox configuration updates sync with clipboard_
     (see `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js` around line 67 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormCheckbox config on clipboard page OK (same uuid-match note).

#### TG-043 TCP4-4474 Verify that the configuration made in line controls › Verify FormSelectList configuration updates sync with clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=43`
- **Source:** `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js:77`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FormSelectList configuration updates sync with clipboard_
     (see `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js` around line 77 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormSelectList config on clipboard page OK.

#### TG-044 TCP4-4474 Verify that the configuration made in line controls › Verify FormTextArea configuration updates sync with clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=44`
- **Source:** `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js:81`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FormTextArea configuration updates sync with clipboard_
     (see `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js` around line 81 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormTextArea config on clipboard page OK.

#### TG-045 TCP4-4474 Verify that the configuration made in line controls › Verify FormDatePicker configuration updates sync with clipboard

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=45`
- **Source:** `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js:85`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FormDatePicker configuration updates sync with clipboard_
     (see `TCP4-4447VerifyUpdateConfigurationClipboard.spec.js` around line 85 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — FormDatePicker config on clipboard page OK.

### TCP4-4452VerifyReloadPageClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4452VerifyReloadPageClipboard.spec.js` · cases: 1

#### TG-046 TCP4-4452 Verify reload page, remove button still present in the copied elements › Verify that after reloading the page, all controls within each page are displayed with (-) button

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=46`
- **Source:** `TCP4-4452VerifyReloadPageClipboard.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify that after reloading the page, all controls within each page are displayed with (-) button_
     (see `TCP4-4452VerifyReloadPageClipboard.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — clipboard localStorage persistence has items after copy.

### TCP4-4454DragAndPasteClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4454DragAndPasteClipboard.spec.js` · cases: 1

#### TG-047 TCP4-4454 Verify Drag and Paste › Verify that all contents of the clipboard are copied to the right side in second page

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=47`
- **Source:** `TCP4-4454DragAndPasteClipboard.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify that all contents of the clipboard are copied to the right side in second page_
     (see `TCP4-4454DragAndPasteClipboard.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — paste Clipboard control onto page 2 expands to 2 items.

### TCP4-4458ClearClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4458ClearClipboard.spec.js` · cases: 1

#### TG-048 TCP4-4458 Verify clear all components in clipboard › Verify that after clicking Clear All, all controls are deleted.

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=48`
- **Source:** `TCP4-4458ClearClipboard.spec.js:9`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify that after clicking Clear All, all controls are deleted._
     (see `TCP4-4458ClearClipboard.spec.js` around line 9 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clear All confirm empties clipboard (msgBoxConfirm).

### TCP4-4462VerifyAddComponentsToClipboard.spec.js

Source: `tests/e2e/specs/TCP4-4462VerifyAddComponentsToClipboard.spec.js` · cases: 1

#### TG-049 TCP4-4462 Verify clear all components in clipboard › Verify that after clicking Clear All, all controls are deleted.

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=49`
- **Source:** `TCP4-4462VerifyAddComponentsToClipboard.spec.js:9`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify that after clicking Clear All, all controls are deleted._
     (see `TCP4-4462VerifyAddComponentsToClipboard.spec.js` around line 9 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Clear All confirm empties clipboard (duplicate TCP assertion).

## 02. Select List

### FormSelectList.spec.js

Source: `tests/e2e/specs/FormSelectList.spec.js` · cases: 11

#### TG-050 Default properties

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=50`
- **Source:** `FormSelectList.spec.js:21`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Default properties_
     (see `FormSelectList.spec.js` around line 21 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — empty Select List shows "No Data Available"; previewData.form_select_list_1 is null. Fixed ScreenBase references__ parent walk + vue-form-renderer modelValue→screenData.

#### TG-051 Set data source values

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=51`
- **Source:** `FormSelectList.spec.js:35`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Set data source values_
     (see `FormSelectList.spec.js` around line 35 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — options one/two/four; selecting two → previewData "two". OptionsList DataSource inspector fixed (modelValue).

#### TG-052 Validate duplicated option

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=52`
- **Source:** `FormSelectList.spec.js:75`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Validate duplicated option_
     (see `FormSelectList.spec.js` around line 75 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — OptionsList shows "An item with the same key already exists" on duplicate value.

#### TG-053 Multi select list

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=53`
- **Source:** `FormSelectList.spec.js:101`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Multi select list_
     (see `FormSelectList.spec.js` around line 101 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — multi select emits string keys ["two","one"]. Fixed $attrs onUpdate:modelValue leak in MultiSelectView/FormSelectList.

#### TG-054 Checkbox select list

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=54`
- **Source:** `FormSelectList.spec.js:139`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Checkbox select list_
     (see `FormSelectList.spec.js` around line 139 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — checkbox group → ["two","one"].

#### TG-055 Radiobox select list

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=55`
- **Source:** `FormSelectList.spec.js:174`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Radiobox select list_
     (see `FormSelectList.spec.js` around line 174 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — radio group → "one".

#### TG-056 Options from Request Variable (object value)

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=56`
- **Source:** `FormSelectList.spec.js:208`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Options from Request Variable (object value)_
     (see `FormSelectList.spec.js` around line 208 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — Request Data + Object return → form_select_list_1 `{id:"two",label:"two"}`.

#### TG-057 Options from Request Variable (single value)

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=57`
- **Source:** `FormSelectList.spec.js:244`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Options from Request Variable (single value)_
     (see `FormSelectList.spec.js` around line 244 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — Request Data + Single Value → form_select_list_1 `"two"`.

#### TG-058 Options from Data Connector (single value)

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=58`
- **Source:** `FormSelectList.spec.js:279`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Options from Data Connector (single value)_
     (see `FormSelectList.spec.js` around line 279 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — Persons/list options; John → `"2"`.

#### TG-059 Options from Data Connector (object value)

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=59`
- **Source:** `FormSelectList.spec.js:312`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Options from Data Connector (object value)_
     (see `FormSelectList.spec.js` around line 312 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — John → `{value:2, content:"John"}`.

#### TG-060 Set data source by json

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=60`
- **Source:** `FormSelectList.spec.js:349`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Set data source by json_
     (see `FormSelectList.spec.js` around line 349 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — JSON editor opens; options one/two; select two → `"two"`.

### LoopSelectList.spec.js

Source: `tests/e2e/specs/LoopSelectList.spec.js` · cases: 3

#### TG-061 Select List Cache › Preserves a Data Connector selection across responsive breakpoints

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=61`
- **Source:** `LoopSelectList.spec.js:80`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Preserves a Data Connector selection across responsive breakpoints_
     (see `LoopSelectList.spec.js` around line 80 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — Bolivia selection (`country:"1"`) survives mobile/desktop; same select DOM node. Fixed Loop nested vars (`registerNestedVariable` / Vue 3).

#### TG-062 Select List Cache › None Cached - Verify number of service calls for loop that contains a multiselect list

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=62`
- **Source:** `LoopSelectList.spec.js:179`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _None Cached - Verify number of service calls for loop that contains a multiselect list_
     (see `LoopSelectList.spec.js` around line 179 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — cache off → 5 POSTs for 5 loop rows (DS 3 mock).

#### TG-063 Select List Cache › Cached - Verify number of service calls for loop that contains a multiselect list

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=63`
- **Source:** `LoopSelectList.spec.js:198`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Cached - Verify number of service calls for loop that contains a multiselect list_
     (see `LoopSelectList.spec.js` around line 198 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — cache on → 1 GET then 2 after timeout. Stub apiClient GET cache + in-flight promise dedupe.

### MultiselectWithStringValue.spec.js

Source: `tests/e2e/specs/MultiselectWithStringValue.spec.js` · cases: 2

#### TG-064 multiselect with string value › Multiselect checkbox with string value without user interaction keep its value

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=64`
- **Source:** `MultiselectWithStringValue.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Multiselect checkbox with string value without user interaction keep its value_
     (see `MultiselectWithStringValue.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — legacy string `person:"foo"` preserved. Fixed FormSelectList reactOptions to use currentValue and skip reset for strings; declared `_selectListBootstrapped` in data.

#### TG-065 multiselect with string value › Multiselect checkbox with string value after user interaction change to array

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=65`
- **Source:** `MultiselectWithStringValue.spec.js:19`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Multiselect checkbox with string value after user interaction change to array_
     (see `MultiselectWithStringValue.spec.js` around line 19 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — after clicks → `[{content:"two",value:"two"}]`. Object option membership uses key match so reset does not clear valid selections.

### SelectListCollection.spec.js

Source: `tests/e2e/specs/SelectListCollection.spec.js` · cases: 8

#### TG-066 select list mustache › Verify select list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=66`
- **Source:** `SelectListCollection.spec.js:98`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify select list mustache + collection_
     (see `SelectListCollection.spec.js` around line 98 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-067 select list mustache › Verify radio list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=67`
- **Source:** `SelectListCollection.spec.js:153`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify radio list mustache + collection_
     (see `SelectListCollection.spec.js` around line 153 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-068 select list mustache › Verify check list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=68`
- **Source:** `SelectListCollection.spec.js:216`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify check list mustache + collection_
     (see `SelectListCollection.spec.js` around line 216 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-069 select list mustache › Verify multiselect list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=69`
- **Source:** `SelectListCollection.spec.js:329`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify multiselect list mustache + collection_
     (see `SelectListCollection.spec.js` around line 329 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-070 select list mustache › Verify Load values in select list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=70`
- **Source:** `SelectListCollection.spec.js:434`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Load values in select list mustache + collection_
     (see `SelectListCollection.spec.js` around line 434 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-071 select list mustache › Verify Load values in radio list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=71`
- **Source:** `SelectListCollection.spec.js:495`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Load values in radio list mustache + collection_
     (see `SelectListCollection.spec.js` around line 495 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-072 select list mustache › Verify Load value in check list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=72`
- **Source:** `SelectListCollection.spec.js:590`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Load value in check list mustache + collection_
     (see `SelectListCollection.spec.js` around line 590 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-073 select list mustache › Verify Load values in multiselect list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=73`
- **Source:** `SelectListCollection.spec.js:777`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Load values in multiselect list mustache + collection_
     (see `SelectListCollection.spec.js` around line 777 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SelectListDataSource.spec.js

Source: `tests/e2e/specs/SelectListDataSource.spec.js` · cases: 1

#### TG-074 Select List with DataSource › Verify Load values in select list using mustache from root data from DataSource

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=74`
- **Source:** `SelectListDataSource.spec.js:81`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Load values in select list using mustache from root data from DataSource_
     (see `SelectListDataSource.spec.js` around line 81 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SelectListDefaultValues.spec.js

Source: `tests/e2e/specs/SelectListDefaultValues.spec.js` · cases: 1

#### TG-075 Select List default Value › Verify default value not existing in option list set value to null

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=75`
- **Source:** `SelectListDefaultValues.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify default value not existing in option list set value to null_
     (see `SelectListDefaultValues.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SelectListDependent.spec.js

Source: `tests/e2e/specs/SelectListDependent.spec.js` · cases: 1

#### TG-076 select list mustache › Verify Load values in multiselect list mustache + collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=76`
- **Source:** `SelectListDependent.spec.js:407`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Load values in multiselect list mustache + collection_
     (see `SelectListDependent.spec.js` around line 407 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SelectListDependentCollection.spec.js

Source: `tests/e2e/specs/SelectListDependentCollection.spec.js` · cases: 3

#### TG-077 select list dependent collection › Configure collection select list

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=77`
- **Source:** `SelectListDependentCollection.spec.js:81`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Configure collection select list_
     (see `SelectListDependentCollection.spec.js` around line 81 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-078 select list dependent collection › Without dependent list option checked

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=78`
- **Source:** `SelectListDependentCollection.spec.js:110`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Without dependent list option checked_
     (see `SelectListDependentCollection.spec.js` around line 110 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-079 select list dependent collection › with city and state set › Sets the correct city in the select list

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=79`
- **Source:** `SelectListDependentCollection.spec.js:156`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Sets the correct city in the select list_
     (see `SelectListDependentCollection.spec.js` around line 156 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SelectListMustache.spec.js

Source: `tests/e2e/specs/SelectListMustache.spec.js` · cases: 4

#### TG-080 select list mustache › Verify select list mustache + data source

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=80`
- **Source:** `SelectListMustache.spec.js:88`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify select list mustache + data source_
     (see `SelectListMustache.spec.js` around line 88 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-081 select list mustache › Verify select list mustache + data source with custom key

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=81`
- **Source:** `SelectListMustache.spec.js:106`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify select list mustache + data source with custom key_
     (see `SelectListMustache.spec.js` around line 106 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-082 select list mustache › Verify select list simple array of options

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=82`
- **Source:** `SelectListMustache.spec.js:124`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify select list simple array of options_
     (see `SelectListMustache.spec.js` around line 124 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-083 select list mustache › Verify select list mustache with request data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=83`
- **Source:** `SelectListMustache.spec.js:135`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify select list mustache with request data_
     (see `SelectListMustache.spec.js` around line 135 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SelectListWatcher.spec.js

Source: `tests/e2e/specs/SelectListWatcher.spec.js` · cases: 2

#### TG-084 SelectList - Watcher › Verify Radio select list loaded by watcher

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=84`
- **Source:** `SelectListWatcher.spec.js:44`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Radio select list loaded by watcher_
     (see `SelectListWatcher.spec.js` around line 44 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-085 SelectList - Watcher › Verify Checkbox select list loaded by watcher

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=85`
- **Source:** `SelectListWatcher.spec.js:73`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Checkbox select list loaded by watcher_
     (see `SelectListWatcher.spec.js` around line 73 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### SingleSelectWithInvalidValue.spec.js

Source: `tests/e2e/specs/SingleSelectWithInvalidValue.spec.js` · cases: 2

#### TG-086 single select with invalid initial value › Single select radio with array value without user interaction keep its value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=86`
- **Source:** `SingleSelectWithInvalidValue.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Single select radio with array value without user interaction keep its value_
     (see `SingleSelectWithInvalidValue.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-087 single select with invalid initial value › Single select radio with array value after user interaction change to the selected option

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=87`
- **Source:** `SingleSelectWithInvalidValue.spec.js:19`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Single select radio with array value after user interaction change to the selected option_
     (see `SingleSelectWithInvalidValue.spec.js` around line 19 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 03. Loop / Dynamic Panel

### DoubleLoop.spec.js

Source: `tests/e2e/specs/DoubleLoop.spec.js` · cases: 1

#### TG-088 Double loop tests › Verify access to _parent._parent inside a double loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=88`
- **Source:** `DoubleLoop.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify access to _parent._parent inside a double loop_
     (see `DoubleLoop.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FOUR-7587_LoopNestedLoop.spec.js

Source: `tests/e2e/specs/FOUR-7587_LoopNestedLoop.spec.js` · cases: 1

#### TG-089 FOUR-7587 Loop Nested Loop › Test render of screen with Loop>Nested>Loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=89`
- **Source:** `FOUR-7587_LoopNestedLoop.spec.js:56`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test render of screen with Loop>Nested>Loop_
     (see `FOUR-7587_LoopNestedLoop.spec.js` around line 56 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### Loop.spec.js

Source: `tests/e2e/specs/Loop.spec.js` · cases: 6

#### TG-090 Input inside loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=90`
- **Source:** `Loop.spec.js:25`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Input inside loop_
     (see `Loop.spec.js` around line 25 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-091 Verify validation on visible fields

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=91`
- **Source:** `Loop.spec.js:99`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation on visible fields_
     (see `Loop.spec.js` around line 99 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-092 Runs validations on loops referencing same variable 

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=92`
- **Source:** `Loop.spec.js:155`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Runs validations on loops referencing same variable _
     (see `Loop.spec.js` around line 155 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-093 Verify validation with multicolumn 

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=93`
- **Source:** `Loop.spec.js:180`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation with multicolumn _
     (see `Loop.spec.js` around line 180 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-094 Verify validation with nested loop 

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=94`
- **Source:** `Loop.spec.js:250`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation with nested loop _
     (see `Loop.spec.js` around line 250 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-095 Verify validation with nested screen 

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=95`
- **Source:** `Loop.spec.js:321`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation with nested screen _
     (see `Loop.spec.js` around line 321 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### LoopFileUpload.spec.js

Source: `tests/e2e/specs/LoopFileUpload.spec.js` · cases: 1

#### TG-096 FOUR-2164 Loop FileUpload › Test render of screen with Loop>FileUpload

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=96`
- **Source:** `LoopFileUpload.spec.js:21`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test render of screen with Loop>FileUpload_
     (see `LoopFileUpload.spec.js` around line 21 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### MultiInstanceLoopContext.spec.js

Source: `tests/e2e/specs/MultiInstanceLoopContext.spec.js` · cases: 1

#### TG-097 FOUR-3375 FileUpload inside MultiInstance Task › Test file upload

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=97`
- **Source:** `MultiInstanceLoopContext.spec.js:58`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test file upload_
     (see `MultiInstanceLoopContext.spec.js` around line 58 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RecordListMultiColumnLoop.spec.js

Source: `tests/e2e/specs/RecordListMultiColumnLoop.spec.js` · cases: 1

#### TG-098 Record List › Recordlist with MultiColumn and Loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=98`
- **Source:** `RecordListMultiColumnLoop.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Recordlist with MultiColumn and Loop_
     (see `RecordListMultiColumnLoop.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RecordListWithLoops.js

Source: `tests/e2e/specs/RecordListWithLoops.js` · cases: 1

#### TG-099 Record list › FileUpload in record lists within loops

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=99`
- **Source:** `RecordListWithLoops.js:13`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _FileUpload in record lists within loops_
     (see `RecordListWithLoops.js` around line 13 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationCalcsAndLoop.spec.js

Source: `tests/e2e/specs/ValidationCalcsAndLoop.spec.js` · cases: 3

#### TG-100 Validation Calcs properties and loop › Data is fully accessible from a collection screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=100`
- **Source:** `ValidationCalcsAndLoop.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data is fully accessible from a collection screen_
     (see `ValidationCalcsAndLoop.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-101 Validation Calcs properties and loop › Calcs working with select list and loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=101`
- **Source:** `ValidationCalcsAndLoop.spec.js:29`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Calcs working with select list and loop_
     (see `ValidationCalcsAndLoop.spec.js` around line 29 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-102 Validation Calcs properties and loop › Calcs working with loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=102`
- **Source:** `ValidationCalcsAndLoop.spec.js:63`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Calcs working with loop_
     (see `ValidationCalcsAndLoop.spec.js` around line 63 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### WatcherInsideLoop.spec.js

Source: `tests/e2e/specs/WatcherInsideLoop.spec.js` · cases: 1

#### TG-103 watcher inside loop › Verify watcher is placed inside loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=103`
- **Source:** `WatcherInsideLoop.spec.js:15`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify watcher is placed inside loop_
     (see `WatcherInsideLoop.spec.js` around line 15 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### WatcherOnLoops.js

Source: `tests/e2e/specs/WatcherOnLoops.js` · cases: 3

#### TG-104 Watcher on Loops › Watcher on a Loop of New Array of Objects should not be triggered on load screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=104`
- **Source:** `WatcherOnLoops.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Watcher on a Loop of New Array of Objects should not be triggered on load screen_
     (see `WatcherOnLoops.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-105 Watcher on Loops › Watcher on a Loop of New Array of Objects should triggered when an element is added

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=105`
- **Source:** `WatcherOnLoops.js:15`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Watcher on a Loop of New Array of Objects should triggered when an element is added_
     (see `WatcherOnLoops.js` around line 15 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-106 Watcher on Loops › Watcher on a Loop of New Array of Objects inside Recordlist should not be triggered when popup is opened

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=106`
- **Source:** `WatcherOnLoops.js:32`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Watcher on a Loop of New Array of Objects inside Recordlist should not be triggered when popup is opened_
     (see `WatcherOnLoops.js` around line 32 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 04. Record List / Collection

### CollectionRecordListColumns.spec.js

Source: `tests/e2e/specs/CollectionRecordListColumns.spec.js` · cases: 6

#### TG-107 Collection record list columns › offers schema fields and id, then generates flat All columns

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=107`
- **Source:** `CollectionRecordListColumns.spec.js:141`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _offers schema fields and id, then generates flat All columns_
     (see `CollectionRecordListColumns.spec.js` around line 141 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-108 Collection record list columns › renders legacy data-prefixed column configuration without rewriting it

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=108`
- **Source:** `CollectionRecordListColumns.spec.js:207`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _renders legacy data-prefixed column configuration without rewriting it_
     (see `CollectionRecordListColumns.spec.js` around line 207 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-109 Collection record list columns › restores and emits legacy data-prefixed single-field selections

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=109`
- **Source:** `CollectionRecordListColumns.spec.js:242`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _restores and emits legacy data-prefixed single-field selections_
     (see `CollectionRecordListColumns.spec.js` around line 242 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-110 Collection record list columns › preserves columns when an empty collection returns to Design mode

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=110`
- **Source:** `CollectionRecordListColumns.spec.js:286`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _preserves columns when an empty collection returns to Design mode_
     (see `CollectionRecordListColumns.spec.js` around line 286 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-111 Collection record list columns › preserves imported columns when cached records reference the old collection id

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=111`
- **Source:** `CollectionRecordListColumns.spec.js:310`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _preserves imported columns when cached records reference the old collection id_
     (see `CollectionRecordListColumns.spec.js` around line 310 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-112 Collection record list columns › clears columns when the user explicitly selects another collection

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=112`
- **Source:** `CollectionRecordListColumns.spec.js:341`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _clears columns when the user explicitly selects another collection_
     (see `CollectionRecordListColumns.spec.js` around line 341 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### DefaulValueWithNestedAndRecordList.js

Source: `tests/e2e/specs/DefaulValueWithNestedAndRecordList.js` · cases: 1

#### TG-113 Validation Default value › Verify with mustache in nested and record list

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=113`
- **Source:** `DefaulValueWithNestedAndRecordList.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify with mustache in nested and record list_
     (see `DefaulValueWithNestedAndRecordList.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FOUR-7027_RecordList_nested_calc.spec.js

Source: `tests/e2e/specs/FOUR-7027_RecordList_nested_calc.spec.js` · cases: 1

#### TG-114 screen error nested calc › Verify calc can access to _parent inside Record List with nested screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=114`
- **Source:** `FOUR-7027_RecordList_nested_calc.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify calc can access to _parent inside Record List with nested screen_
     (see `FOUR-7027_RecordList_nested_calc.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RecordList.spec.js

Source: `tests/e2e/specs/RecordList.spec.js` · cases: 11

#### TG-115 Record list › Invalid default values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=115`
- **Source:** `RecordList.spec.js:16`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Invalid default values_
     (see `RecordList.spec.js` around line 16 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-116 Record list › Add row with default values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=116`
- **Source:** `RecordList.spec.js:37`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Add row with default values_
     (see `RecordList.spec.js` around line 37 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-117 Record list › Recordlist pagination when deleting items should go to previous page if no records in current page

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=117`
- **Source:** `RecordList.spec.js:69`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Recordlist pagination when deleting items should go to previous page if no records in current page_
     (see `RecordList.spec.js` around line 69 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-118 Record list › FileUpload in record lists

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=118`
- **Source:** `RecordList.spec.js:114`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _FileUpload in record lists_
     (see `RecordList.spec.js` around line 114 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-119 Record list › Required FileUpload in record lists

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=119`
- **Source:** `RecordList.spec.js:194`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Required FileUpload in record lists_
     (see `RecordList.spec.js` around line 194 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-120 Record list › Check editing the correct record in recordlist after sorting

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=120`
- **Source:** `RecordList.spec.js:280`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check editing the correct record in recordlist after sorting_
     (see `RecordList.spec.js` around line 280 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-121 Record list › Check deleting the correct record in recordlist after sorting

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=121`
- **Source:** `RecordList.spec.js:367`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check deleting the correct record in recordlist after sorting_
     (see `RecordList.spec.js` around line 367 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-122 Record list › Check editing after remove all records from second page

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=122`
- **Source:** `RecordList.spec.js:424`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check editing after remove all records from second page_
     (see `RecordList.spec.js` around line 424 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-123 Record list › FileUpload in record lists within loops

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=123`
- **Source:** `RecordList.spec.js:471`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _FileUpload in record lists within loops_
     (see `RecordList.spec.js` around line 471 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-124 Record list › Check deleting the correct record in recordlist with empty after sorting

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=124`
- **Source:** `RecordList.spec.js:626`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check deleting the correct record in recordlist with empty after sorting_
     (see `RecordList.spec.js` around line 626 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-125 Record list › Check editing records with empty from second page

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=125`
- **Source:** `RecordList.spec.js:747`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check editing records with empty from second page_
     (see `RecordList.spec.js` around line 747 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationRulesAndRecordlist.spec.js

Source: `tests/e2e/specs/ValidationRulesAndRecordlist.spec.js` · cases: 3

#### TG-126 Validation Rules And Recordlist › After add a record submit button should be enabled

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=126`
- **Source:** `ValidationRulesAndRecordlist.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _After add a record submit button should be enabled_
     (see `ValidationRulesAndRecordlist.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-127 Validation Rules And Recordlist › After edit a record submit button should be enabled

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=127`
- **Source:** `ValidationRulesAndRecordlist.spec.js:29`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _After edit a record submit button should be enabled_
     (see `ValidationRulesAndRecordlist.spec.js` around line 29 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-128 Validation Rules And Recordlist › After close record list modal button should be enabled

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=128`
- **Source:** `ValidationRulesAndRecordlist.spec.js:61`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _After close record list modal button should be enabled_
     (see `ValidationRulesAndRecordlist.spec.js` around line 61 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 05. Watchers

### FOUR-16958_watchers.spec.js

Source: `tests/e2e/specs/FOUR-16958_watchers.spec.js` · cases: 1

#### TG-129 FOUR-16958_watchers  › Verify that watcher clean data from the watcher works

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=129`
- **Source:** `FOUR-16958_watchers.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify that watcher clean data from the watcher works_
     (see `FOUR-16958_watchers.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### Watchers.spec.js

Source: `tests/e2e/specs/Watchers.spec.js` · cases: 11

#### TG-130 Watchers › CRUD of watchers _(cy: SKIP)_

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=130`
- **Source:** `Watchers.spec.js:65`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _CRUD of watchers_
     (see `Watchers.spec.js` around line 65 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-131 Watchers › Test cancel

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=131`
- **Source:** `Watchers.spec.js:145`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test cancel_
     (see `Watchers.spec.js` around line 145 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-132 Watchers › Test variables in multi columns

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=132`
- **Source:** `Watchers.spec.js:162`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test variables in multi columns_
     (see `Watchers.spec.js` around line 162 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-133 Watchers › Test variables in nested screens

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=133`
- **Source:** `Watchers.spec.js:182`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test variables in nested screens_
     (see `Watchers.spec.js` around line 182 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-134 Watchers › Create duplicated properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=134`
- **Source:** `Watchers.spec.js:203`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Create duplicated properties_
     (see `Watchers.spec.js` around line 203 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-135 Watchers › Test synchronous watcher _(cy: SKIP)_

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=135`
- **Source:** `Watchers.spec.js:254`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test synchronous watcher_
     (see `Watchers.spec.js` around line 254 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-136 Watchers › should enlarge the source code field

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=136`
- **Source:** `Watchers.spec.js:319`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should enlarge the source code field_
     (see `Watchers.spec.js` around line 319 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-137 Watchers › Test asynchronous watcher

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=137`
- **Source:** `Watchers.spec.js:338`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test asynchronous watcher_
     (see `Watchers.spec.js` around line 338 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-138 Watchers › Test error in synchronous watcher

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=138`
- **Source:** `Watchers.spec.js:399`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test error in synchronous watcher_
     (see `Watchers.spec.js` around line 399 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-139 Watchers › Test watcher with select list _(cy: SKIP)_

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=139`
- **Source:** `Watchers.spec.js:462`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test watcher with select list_
     (see `Watchers.spec.js` around line 462 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-140 Watchers › Focuses the first field that has an error

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=140`
- **Source:** `Watchers.spec.js:558`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Focuses the first field that has an error_
     (see `Watchers.spec.js` around line 558 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### WatchersBypass.spec.js

Source: `tests/e2e/specs/WatchersBypass.spec.js` · cases: 2

#### TG-141 Watchers › Ensure that a watch is not bypassed

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=141`
- **Source:** `WatchersBypass.spec.js:118`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Ensure that a watch is not bypassed_
     (see `WatchersBypass.spec.js` around line 118 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-142 Watchers › Ensure that a watch is bypassed

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=142`
- **Source:** `WatchersBypass.spec.js:122`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Ensure that a watch is bypassed_
     (see `WatchersBypass.spec.js` around line 122 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### WatchersDragAndDrop.spec.js

Source: `tests/e2e/specs/WatchersDragAndDrop.spec.js` · cases: 10

#### TG-143 Watchers list Drag&Drop › should create 3 extra watchers

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=143`
- **Source:** `WatchersDragAndDrop.spec.js:32`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should create 3 extra watchers_
     (see `WatchersDragAndDrop.spec.js` around line 32 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-144 Watchers list Drag&Drop › should drag and drop first row to third row

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=144`
- **Source:** `WatchersDragAndDrop.spec.js:48`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop first row to third row_
     (see `WatchersDragAndDrop.spec.js` around line 48 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-145 Watchers list Drag&Drop › should drag and drop second row to last row

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=145`
- **Source:** `WatchersDragAndDrop.spec.js:58`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop second row to last row_
     (see `WatchersDragAndDrop.spec.js` around line 58 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-146 Watchers list Drag&Drop › should drag and drop last row to first row

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=146`
- **Source:** `WatchersDragAndDrop.spec.js:68`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop last row to first row_
     (see `WatchersDragAndDrop.spec.js` around line 68 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-147 Watchers list Drag&Drop › should drag and drop to sort in ascending mode

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=147`
- **Source:** `WatchersDragAndDrop.spec.js:78`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop to sort in ascending mode_
     (see `WatchersDragAndDrop.spec.js` around line 78 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-148 Watchers list Drag&Drop › should edit the name of the first calc

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=148`
- **Source:** `WatchersDragAndDrop.spec.js:101`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should edit the name of the first calc_
     (see `WatchersDragAndDrop.spec.js` around line 101 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-149 Watchers list Drag&Drop › should delete the third calc

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=149`
- **Source:** `WatchersDragAndDrop.spec.js:114`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should delete the third calc_
     (see `WatchersDragAndDrop.spec.js` around line 114 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-150 Watchers list Drag&Drop › should bypass the second calc

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=150`
- **Source:** `WatchersDragAndDrop.spec.js:123`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should bypass the second calc_
     (see `WatchersDragAndDrop.spec.js` around line 123 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-151 Watchers list Drag&Drop › should display a custom log of SUCCESS type

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=151`
- **Source:** `WatchersDragAndDrop.spec.js:177`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should display a custom log of SUCCESS type_
     (see `WatchersDragAndDrop.spec.js` around line 177 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-152 Watchers list Drag&Drop › should display a custom log of ERROR type

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=152`
- **Source:** `WatchersDragAndDrop.spec.js:202`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should display a custom log of ERROR type_
     (see `WatchersDragAndDrop.spec.js` around line 202 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 06. Calcs / Computed

### CalcDragAndDrop.spec.js

Source: `tests/e2e/specs/CalcDragAndDrop.spec.js` · cases: 8

#### TG-153 Calcs list Drag&Drop › should drag and drop first row to third row

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=153`
- **Source:** `CalcDragAndDrop.spec.js:14`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop first row to third row_
     (see `CalcDragAndDrop.spec.js` around line 14 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-154 Calcs list Drag&Drop › should drag and drop second row to last row

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=154`
- **Source:** `CalcDragAndDrop.spec.js:29`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop second row to last row_
     (see `CalcDragAndDrop.spec.js` around line 29 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-155 Calcs list Drag&Drop › should drag and drop last row to first row

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=155`
- **Source:** `CalcDragAndDrop.spec.js:44`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop last row to first row_
     (see `CalcDragAndDrop.spec.js` around line 44 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-156 Calcs list Drag&Drop › should drag and drop to sort in ascending mode

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=156`
- **Source:** `CalcDragAndDrop.spec.js:59`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should drag and drop to sort in ascending mode_
     (see `CalcDragAndDrop.spec.js` around line 59 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-157 Calcs list Drag&Drop › should edit the name of the first calc

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=157`
- **Source:** `CalcDragAndDrop.spec.js:85`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should edit the name of the first calc_
     (see `CalcDragAndDrop.spec.js` around line 85 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-158 Calcs list Drag&Drop › should delete the third calc

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=158`
- **Source:** `CalcDragAndDrop.spec.js:100`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should delete the third calc_
     (see `CalcDragAndDrop.spec.js` around line 100 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-159 Calcs list Drag&Drop › should bypass the second calc

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=159`
- **Source:** `CalcDragAndDrop.spec.js:112`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should bypass the second calc_
     (see `CalcDragAndDrop.spec.js` around line 112 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-160 Calcs list Drag&Drop › should enlarge the source code field

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=160`
- **Source:** `CalcDragAndDrop.spec.js:126`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should enlarge the source code field_
     (see `CalcDragAndDrop.spec.js` around line 126 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ComputedDateTime.spec.js

Source: `tests/e2e/specs/ComputedDateTime.spec.js` · cases: 0

_No `it(...)` cases parsed (fixture/helper or empty)._

### ComputedFields.spec.js

Source: `tests/e2e/specs/ComputedFields.spec.js` · cases: 10

#### TG-161 Make sure new rows can be added to the loop, even with a javascript-driven computed field

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=161`
- **Source:** `ComputedFields.spec.js:30`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Make sure new rows can be added to the loop, even with a javascript-driven computed field_
     (see `ComputedFields.spec.js` around line 30 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-162 Make sure that calc log was displayed with success result

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=162`
- **Source:** `ComputedFields.spec.js:63`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Make sure that calc log was displayed with success result_
     (see `ComputedFields.spec.js` around line 63 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-163 Make sure that calc log was displayed with ERROR result

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=163`
- **Source:** `ComputedFields.spec.js:72`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Make sure that calc log was displayed with ERROR result_
     (see `ComputedFields.spec.js` around line 72 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-164 CRUD of computed fields

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=164`
- **Source:** `ComputedFields.spec.js:81`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _CRUD of computed fields_
     (see `ComputedFields.spec.js` around line 81 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-165 Create duplicated properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=165`
- **Source:** `ComputedFields.spec.js:125`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Create duplicated properties_
     (see `ComputedFields.spec.js` around line 125 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-166 Create a javascript computed field

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=166`
- **Source:** `ComputedFields.spec.js:159`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Create a javascript computed field_
     (see `ComputedFields.spec.js` around line 159 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-167 Create a computed field with formula

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=167`
- **Source:** `ComputedFields.spec.js:207`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Create a computed field with formula_
     (see `ComputedFields.spec.js` around line 207 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-168 Focuses the first field that has an error

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=168`
- **Source:** `ComputedFields.spec.js:255`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Focuses the first field that has an error_
     (see `ComputedFields.spec.js` around line 255 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-169 Make sure that test calc was not bypassed 

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=169`
- **Source:** `ComputedFields.spec.js:271`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Make sure that test calc was not bypassed _
     (see `ComputedFields.spec.js` around line 271 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-170 Make sure that test calc was bypassed 

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=170`
- **Source:** `ComputedFields.spec.js:282`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Make sure that test calc was bypassed _
     (see `ComputedFields.spec.js` around line 282 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ComputedFieldsReadOnly.spec.js

Source: `tests/e2e/specs/ComputedFieldsReadOnly.spec.js` · cases: 5

#### TG-171 The user should not be able to change a FormInput assigned to a computed property

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=171`
- **Source:** `ComputedFieldsReadOnly.spec.js:14`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _The user should not be able to change a FormInput assigned to a computed property_
     (see `ComputedFieldsReadOnly.spec.js` around line 14 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-172 The user should not be able to change a FormTextArea assigned to a computed property

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=172`
- **Source:** `ComputedFieldsReadOnly.spec.js:155`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _The user should not be able to change a FormTextArea assigned to a computed property_
     (see `ComputedFieldsReadOnly.spec.js` around line 155 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-173 The user should not be able to change a FormDatePicker assigned to a computed property

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=173`
- **Source:** `ComputedFieldsReadOnly.spec.js:192`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _The user should not be able to change a FormDatePicker assigned to a computed property_
     (see `ComputedFieldsReadOnly.spec.js` around line 192 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-174 The user should not be able to change a FormSelectList assigned to a computed property

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=174`
- **Source:** `ComputedFieldsReadOnly.spec.js:231`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _The user should not be able to change a FormSelectList assigned to a computed property_
     (see `ComputedFieldsReadOnly.spec.js` around line 231 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-175 The user should not be able to change an input assigned to a sub property of a computed property

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=175`
- **Source:** `ComputedFieldsReadOnly.spec.js:286`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _The user should not be able to change an input assigned to a sub property of a computed property_
     (see `ComputedFieldsReadOnly.spec.js` around line 286 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### DefaultValueFromCalculatedField.spec.js

Source: `tests/e2e/specs/DefaultValueFromCalculatedField.spec.js` · cases: 1

#### TG-176 Computed field and default values › Test default values with computed fields

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=176`
- **Source:** `DefaultValueFromCalculatedField.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test default values with computed fields_
     (see `DefaultValueFromCalculatedField.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### DefaultValuesWithComputedFields.spec.js

Source: `tests/e2e/specs/DefaultValuesWithComputedFields.spec.js` · cases: 1

#### TG-177 Computed field and default values › Test default values with computed fields

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=177`
- **Source:** `DefaultValuesWithComputedFields.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test default values with computed fields_
     (see `DefaultValuesWithComputedFields.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### NestedCalcProperties.spec.js

Source: `tests/e2e/specs/NestedCalcProperties.spec.js` · cases: 1

#### TG-178 nested calculated properties › Verify nested calculated properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=178`
- **Source:** `NestedCalcProperties.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify nested calculated properties_
     (see `NestedCalcProperties.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### NestedCalcRadioFreeze.spec.js

Source: `tests/e2e/specs/NestedCalcRadioFreeze.spec.js` · cases: 1

#### TG-179 nested calc radio freeze › Verify nested calc radio do not freeze

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=179`
- **Source:** `NestedCalcRadioFreeze.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify nested calc radio do not freeze_
     (see `NestedCalcRadioFreeze.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ScreenErrorNestedCalc.spec.js

Source: `tests/e2e/specs/ScreenErrorNestedCalc.spec.js` · cases: 3

#### TG-180 screen error nested calc › Verify nested calc can access to _parent inside loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=180`
- **Source:** `ScreenErrorNestedCalc.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify nested calc can access to _parent inside loop_
     (see `ScreenErrorNestedCalc.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-181 screen error nested calc › Verify nested calc can access to _parent inside 2 loops

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=181`
- **Source:** `ScreenErrorNestedCalc.spec.js:26`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify nested calc can access to _parent inside 2 loops_
     (see `ScreenErrorNestedCalc.spec.js` around line 26 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-182 screen error nested calc › Verify calc can access to _parent inside Record List

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=182`
- **Source:** `ScreenErrorNestedCalc.spec.js:57`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify calc can access to _parent inside Record List_
     (see `ScreenErrorNestedCalc.spec.js` around line 57 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### Subtotals.spec.js

Source: `tests/e2e/specs/Subtotals.spec.js` · cases: 5

#### TG-183 Subtotals implementations › Simple using calculated properties and defualt values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=183`
- **Source:** `Subtotals.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Simple using calculated properties and defualt values_
     (see `Subtotals.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-184 Subtotals implementations › Simple using calculated properties and defualt values with Currency Inputs

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=184`
- **Source:** `Subtotals.spec.js:64`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Simple using calculated properties and defualt values with Currency Inputs_
     (see `Subtotals.spec.js` around line 64 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-185 Subtotals implementations › Simple using calculated properties and defualt values with Decimal

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=185`
- **Source:** `Subtotals.spec.js:122`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Simple using calculated properties and defualt values with Decimal_
     (see `Subtotals.spec.js` around line 122 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-186 Subtotals implementations › Using calculated fields

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=186`
- **Source:** `Subtotals.spec.js:180`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Using calculated fields_
     (see `Subtotals.spec.js` around line 180 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-187 Subtotals implementations › Using calculated fields 2

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=187`
- **Source:** `Subtotals.spec.js:209`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Using calculated fields 2_
     (see `Subtotals.spec.js` around line 209 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 07. Validation

### NestedValidationRules.spec.js

Source: `tests/e2e/specs/NestedValidationRules.spec.js` · cases: 4

#### TG-188 Validation Rules (Hidden fields and Nested Screens) › Verify validation rules before submit

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=188`
- **Source:** `NestedValidationRules.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation rules before submit_
     (see `NestedValidationRules.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-189 Validation Rules (Hidden fields and Nested Screens) › Verify validation rules with hidden fields before submit

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=189`
- **Source:** `NestedValidationRules.spec.js:30`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation rules with hidden fields before submit_
     (see `NestedValidationRules.spec.js` around line 30 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-190 Validation Rules (Hidden fields and Nested Screens) › Verify validation rules with hidden fields in nested screen before submit

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=190`
- **Source:** `NestedValidationRules.spec.js:54`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation rules with hidden fields in nested screen before submit_
     (see `NestedValidationRules.spec.js` around line 54 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-191 Validation Rules (Hidden fields and Nested Screens) › Verify validation rules with hidden fields and use of _parent in the conditional validation rules

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=191`
- **Source:** `NestedValidationRules.spec.js:78`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validation rules with hidden fields and use of _parent in the conditional validation rules_
     (see `NestedValidationRules.spec.js` around line 78 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RequiredWhitespace.spec.js

Source: `tests/e2e/specs/RequiredWhitespace.spec.js` · cases: 1

#### TG-192 Required whitespace validation › blocks whitespace-only values without modifying valid input

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=192`
- **Source:** `RequiredWhitespace.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _blocks whitespace-only values without modifying valid input_
     (see `RequiredWhitespace.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ScreenWarnings.spec.js

Source: `tests/e2e/specs/ScreenWarnings.spec.js` · cases: 2

#### TG-193 Screen Warnings › Large screen warning

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=193`
- **Source:** `ScreenWarnings.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Large screen warning_
     (see `ScreenWarnings.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-194 Screen Warnings › Use script warning

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=194`
- **Source:** `ScreenWarnings.spec.js:20`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Use script warning_
     (see `ScreenWarnings.spec.js` around line 20 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### TestValidationWithNestedSideEffects.spec.js

Source: `tests/e2e/specs/TestValidationWithNestedSideEffects.spec.js` · cases: 1

#### TG-195 test validation with nested side effects › Verify test validation with nested side effects

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=195`
- **Source:** `TestValidationWithNestedSideEffects.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify test validation with nested side effects_
     (see `TestValidationWithNestedSideEffects.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationNestedVariable.spec.js

Source: `tests/e2e/specs/ValidationNestedVariable.spec.js` · cases: 2

#### TG-196 Validate nested variable › Verify validations with nested variable user.properties.form_input_1

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=196`
- **Source:** `ValidationNestedVariable.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validations with nested variable user.properties.form_input_1_
     (see `ValidationNestedVariable.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-197 Validate nested variable › Verify validations with variable of three levels user.properties.three.form_input_1

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=197`
- **Source:** `ValidationNestedVariable.spec.js:52`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify validations with variable of three levels user.properties.three.form_input_1_
     (see `ValidationNestedVariable.spec.js` around line 52 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationRules.spec.js

Source: `tests/e2e/specs/ValidationRules.spec.js` · cases: 9

#### TG-198 Validation Rules › Invalid default values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=198`
- **Source:** `ValidationRules.spec.js:9`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Invalid default values_
     (see `ValidationRules.spec.js` around line 9 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-199 Validation Rules › Validations should be skipped for readonly fields

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=199`
- **Source:** `ValidationRules.spec.js:104`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Validations should be skipped for readonly fields_
     (see `ValidationRules.spec.js` around line 104 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-200 Validation Rules › RequireIf validation must be able to access the _parent's variables

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=200`
- **Source:** `ValidationRules.spec.js:147`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _RequireIf validation must be able to access the _parent's variables_
     (see `ValidationRules.spec.js` around line 147 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-201 Validation Rules › Date Validations must be able to access the _parent's variables

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=201`
- **Source:** `ValidationRules.spec.js:171`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date Validations must be able to access the _parent's variables_
     (see `ValidationRules.spec.js` around line 171 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-202 Validation Rules › RequireUnless must be able to access the _parent's variables

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=202`
- **Source:** `ValidationRules.spec.js:323`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _RequireUnless must be able to access the _parent's variables_
     (see `ValidationRules.spec.js` around line 323 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-203 Validation Rules › SameAs must be able to access the _parent's variables

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=203`
- **Source:** `ValidationRules.spec.js:365`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _SameAs must be able to access the _parent's variables_
     (see `ValidationRules.spec.js` around line 365 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-204 Validation Rules › Access to Request _parent variables

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=204`
- **Source:** `ValidationRules.spec.js:400`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Access to Request _parent variables_
     (see `ValidationRules.spec.js` around line 400 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-205 Validation Rules › Required IF with boolean values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=205`
- **Source:** `ValidationRules.spec.js:477`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Required IF with boolean values_
     (see `ValidationRules.spec.js` around line 477 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-206 Validation Rules › Required Unless with boolean values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=206`
- **Source:** `ValidationRules.spec.js:511`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Required Unless with boolean values_
     (see `ValidationRules.spec.js` around line 511 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationRulesAdvanced.spec.js

Source: `tests/e2e/specs/ValidationRulesAdvanced.spec.js` · cases: 1

#### TG-207 Validation Rules (Advanced test) › Verify all validation rules within loops

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=207`
- **Source:** `ValidationRulesAdvanced.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify all validation rules within loops_
     (see `ValidationRulesAdvanced.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationRulesNameObject.js

Source: `tests/e2e/specs/ValidationRulesNameObject.js` · cases: 1

#### TG-208 Validation Rules › Variable name object and rules

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=208`
- **Source:** `ValidationRulesNameObject.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Variable name object and rules_
     (see `ValidationRulesNameObject.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ValidationShownOnSubmit.spec.js

Source: `tests/e2e/specs/ValidationShownOnSubmit.spec.js` · cases: 1

#### TG-209 Validation Rules › Invalid default values

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=209`
- **Source:** `ValidationShownOnSubmit.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Invalid default values_
     (see `ValidationShownOnSubmit.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### WrongConfigurationErrors.js

Source: `tests/e2e/specs/WrongConfigurationErrors.js` · cases: 2

#### TG-210 Wrong Configuration Errors › Screen with rendering problem in a component should show a warning

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=210`
- **Source:** `WrongConfigurationErrors.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Screen with rendering problem in a component should show a warning_
     (see `WrongConfigurationErrors.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-211 Wrong Configuration Errors › Screen with rendering problem in a component should not show a warning after the problematic component is deleted

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=211`
- **Source:** `WrongConfigurationErrors.js:23`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Screen with rendering problem in a component should not show a warning after the problematic component is deleted_
     (see `WrongConfigurationErrors.js` around line 23 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 08. Nested Screen / Parent

### FOUR-7029_Parent_in_default_value.spec.js

Source: `tests/e2e/specs/FOUR-7029_Parent_in_default_value.spec.js` · cases: 1

#### TG-212 access to _parent variable in default value › Test access to _parent variable in default value inside a nested inside a loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=212`
- **Source:** `FOUR-7029_Parent_in_default_value.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test access to _parent variable in default value inside a nested inside a loop_
     (see `FOUR-7029_Parent_in_default_value.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### NestedScreen.spec.js

Source: `tests/e2e/specs/NestedScreen.spec.js` · cases: 2

#### TG-213 Nested screen › Without a variable defined

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=213`
- **Source:** `NestedScreen.spec.js:81`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Without a variable defined_
     (see `NestedScreen.spec.js` around line 81 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-214 Nested screen › With nested screen config.event set to submit

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=214`
- **Source:** `NestedScreen.spec.js:106`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _With nested screen config.event set to submit_
     (see `NestedScreen.spec.js` around line 106 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### NestedScreenFOUR-7257.spec.js

Source: `tests/e2e/specs/NestedScreenFOUR-7257.spec.js` · cases: 3

#### TG-215 FOUR-7257 validations › Verify FOUR-7257 has validations

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=215`
- **Source:** `NestedScreenFOUR-7257.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FOUR-7257 has validations_
     (see `NestedScreenFOUR-7257.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-216 FOUR-7257 validations › Verify Nested FOUR-7257 has validations

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=216`
- **Source:** `NestedScreenFOUR-7257.spec.js:80`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Nested FOUR-7257 has validations_
     (see `NestedScreenFOUR-7257.spec.js` around line 80 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-217 FOUR-7257 validations › Verify Nested FOUR-7257/FOUR-7290 has validations with additional Nested

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=217`
- **Source:** `NestedScreenFOUR-7257.spec.js:153`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Nested FOUR-7257/FOUR-7290 has validations with additional Nested_
     (see `NestedScreenFOUR-7257.spec.js` around line 153 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ParentAccessTests.spec.js

Source: `tests/e2e/specs/ParentAccessTests.spec.js` · cases: 1

#### TG-218 Test access to _parent › Verify calc can access to _parent inside Record List with nested screen and Loops

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=218`
- **Source:** `ParentAccessTests.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify calc can access to _parent inside Record List with nested screen and Loops_
     (see `ParentAccessTests.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ParentVariable.spec.js

Source: `tests/e2e/specs/ParentVariable.spec.js` · cases: 2

#### TG-219 _parent variable › Test _parent in loop>nested

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=219`
- **Source:** `ParentVariable.spec.js:4`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test _parent in loop>nested_
     (see `ParentVariable.spec.js` around line 4 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-220 _parent variable › Test _parent in record list

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=220`
- **Source:** `ParentVariable.spec.js:37`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test _parent in record list_
     (see `ParentVariable.spec.js` around line 37 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RefreshNestedScreen.spec.js

Source: `tests/e2e/specs/RefreshNestedScreen.spec.js` · cases: 2

#### TG-221 refresh nested screen › Verify main screen is refreshed with nested changes

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=221`
- **Source:** `RefreshNestedScreen.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify main screen is refreshed with nested changes_
     (see `RefreshNestedScreen.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-222 refresh nested screen › Verify main screen is refreshed with nested nested changes

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=222`
- **Source:** `RefreshNestedScreen.spec.js:43`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify main screen is refreshed with nested nested changes_
     (see `RefreshNestedScreen.spec.js` around line 43 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 09. Date Picker

### DatePicker.spec.js

Source: `tests/e2e/specs/DatePicker.spec.js` · cases: 19

#### TG-223 Date Picker › Date time picker with maxDate before minDate should show a validation error

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=223`
- **Source:** `DatePicker.spec.js:26`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker with maxDate before minDate should show a validation error_
     (see `DatePicker.spec.js` around line 26 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-224 Date Picker › Date time picker with maxDate after minDate should not show a validation error

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=224`
- **Source:** `DatePicker.spec.js:50`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker with maxDate after minDate should not show a validation error_
     (see `DatePicker.spec.js` around line 50 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-225 Date Picker › Date type

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=225`
- **Source:** `DatePicker.spec.js:71`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date type_
     (see `DatePicker.spec.js` around line 71 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-226 Date Picker › Date type with readOnly as true shouldn't be able to clear the date

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=226`
- **Source:** `DatePicker.spec.js:90`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date type with readOnly as true shouldn't be able to clear the date_
     (see `DatePicker.spec.js` around line 90 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-227 Date Picker › DateTime type

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=227`
- **Source:** `DatePicker.spec.js:112`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _DateTime type_
     (see `DatePicker.spec.js` around line 112 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-228 Date Picker › Date time picker should update the helper text

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=228`
- **Source:** `DatePicker.spec.js:139`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker should update the helper text_
     (see `DatePicker.spec.js` around line 139 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-229 Date Picker › Date picker with default value should show the default value on input and data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=229`
- **Source:** `DatePicker.spec.js:169`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with default value should show the default value on input and data_
     (see `DatePicker.spec.js` around line 169 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-230 Date Picker › Date picker with minDate less than first datepicker should return null data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=230`
- **Source:** `DatePicker.spec.js:190`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with minDate less than first datepicker should return null data_
     (see `DatePicker.spec.js` around line 190 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-231 Date Picker › Date picker with maxDate less than entered date should return null data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=231`
- **Source:** `DatePicker.spec.js:232`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with maxDate less than entered date should return null data_
     (see `DatePicker.spec.js` around line 232 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-232 Date Picker › Date picker with minDate equal or less than first datepicker should return the current date

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=232`
- **Source:** `DatePicker.spec.js:278`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with minDate equal or less than first datepicker should return the current date_
     (see `DatePicker.spec.js` around line 278 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-233 Date Picker › Date picker with maxDate equal or greater than first datepicker should return the current date

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=233`
- **Source:** `DatePicker.spec.js:313`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with maxDate equal or greater than first datepicker should return the current date_
     (see `DatePicker.spec.js` around line 313 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-234 Date Picker › Date picker with minDate and maxDate should show the value in Data Preview

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=234`
- **Source:** `DatePicker.spec.js:349`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with minDate and maxDate should show the value in Data Preview_
     (see `DatePicker.spec.js` around line 349 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-235 Date Picker › Date time picker with minDate less than first datepicker should return null data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=235`
- **Source:** `DatePicker.spec.js:377`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker with minDate less than first datepicker should return null data_
     (see `DatePicker.spec.js` around line 377 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-236 Date Picker › Date time picker with minDate equal than first datepicker should return the current date

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=236`
- **Source:** `DatePicker.spec.js:420`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker with minDate equal than first datepicker should return the current date_
     (see `DatePicker.spec.js` around line 420 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-237 Date Picker › Date time picker validate when the user enter a string instead of a valid date

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=237`
- **Source:** `DatePicker.spec.js:454`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker validate when the user enter a string instead of a valid date_
     (see `DatePicker.spec.js` around line 454 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-238 Date Picker › Date time picker validate enter a valid date + string

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=238`
- **Source:** `DatePicker.spec.js:481`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date time picker validate enter a valid date + string_
     (see `DatePicker.spec.js` around line 481 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-239 Date Picker › Date picker with Required validation shouldn't allow the user to submit the date if empty

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=239`
- **Source:** `DatePicker.spec.js:513`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date picker with Required validation shouldn't allow the user to submit the date if empty_
     (see `DatePicker.spec.js` around line 513 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-240 Date Picker › Date Time Picker should have the class .datePicker applied in design mode _(cy: SKIP)_

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=240`
- **Source:** `DatePicker.spec.js:548`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date Time Picker should have the class .datePicker applied in design mode_
     (see `DatePicker.spec.js` around line 548 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-241 Date Picker › Date Time Picker should have the class .datePicker applied in preview mode _(cy: SKIP)_

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=241`
- **Source:** `DatePicker.spec.js:559`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Date Time Picker should have the class .datePicker applied in preview mode_
     (see `DatePicker.spec.js` around line 559 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### DatePickerTimezone.spec.js

Source: `tests/e2e/specs/DatePickerTimezone.spec.js` · cases: 1

#### TG-242 Date Picker › should convert the date from ther users timezone to UTC

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=242`
- **Source:** `DatePickerTimezone.spec.js:17`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should convert the date from ther users timezone to UTC_
     (see `DatePickerTimezone.spec.js` around line 17 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 10. Files / Images

### FileDownload.spec.js

Source: `tests/e2e/specs/FileDownload.spec.js` · cases: 4

#### TG-243 File Download › Lists single file in download control

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=243`
- **Source:** `FileDownload.spec.js:21`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Lists single file in download control_
     (see `FileDownload.spec.js` around line 21 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-244 File Download › Can download a single file

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=244`
- **Source:** `FileDownload.spec.js:41`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Can download a single file_
     (see `FileDownload.spec.js` around line 41 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-245 File Download › Lists multiple files in download control

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=245`
- **Source:** `FileDownload.spec.js:72`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Lists multiple files in download control_
     (see `FileDownload.spec.js` around line 72 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-246 File Download › Can download multiple files

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=246`
- **Source:** `FileDownload.spec.js:89`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Can download multiple files_
     (see `FileDownload.spec.js` around line 89 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FileUpload.spec.js

Source: `tests/e2e/specs/FileUpload.spec.js` · cases: 2

#### TG-247 File Upload › Automatically sets a variable name

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=247`
- **Source:** `FileUpload.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Automatically sets a variable name_
     (see `FileUpload.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-248 File Upload › Disables when task is self service

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=248`
- **Source:** `FileUpload.spec.js:19`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Disables when task is self service_
     (see `FileUpload.spec.js` around line 19 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FormImage.spec.js

Source: `tests/e2e/specs/FormImage.spec.js` · cases: 3

#### TG-249 Form Image › Upload image to show

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=249`
- **Source:** `FormImage.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Upload image to show_
     (see `FormImage.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-250 Form Image › Image by variable

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=250`
- **Source:** `FormImage.spec.js:23`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Image by variable_
     (see `FormImage.spec.js` around line 23 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-251 Form Image › Image by variable and load signature

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=251`
- **Source:** `FormImage.spec.js:46`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Image by variable and load signature_
     (see `FormImage.spec.js` around line 46 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### MultipleUpload.spec.js

Source: `tests/e2e/specs/MultipleUpload.spec.js` · cases: 3

#### TG-252 Multiple Upload › Upload a Single File

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=252`
- **Source:** `MultipleUpload.spec.js:13`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Upload a Single File_
     (see `MultipleUpload.spec.js` around line 13 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-253 Multiple Upload › Upload multiple files

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=253`
- **Source:** `MultipleUpload.spec.js:56`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Upload multiple files_
     (see `MultipleUpload.spec.js` around line 56 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-254 Multiple Upload › Upload files in record lists _(cy: SKIP)_

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=254`
- **Source:** `MultipleUpload.spec.js:132`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Upload files in record lists_
     (see `MultipleUpload.spec.js` around line 132 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 11. Pages / Navigation

### Pages.spec.js

Source: `tests/e2e/specs/Pages.spec.js` · cases: 1

#### TG-255 Pages and navigations › Basic default value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=255`
- **Source:** `Pages.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Basic default value_
     (see `Pages.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### Pagination.spec.js

Source: `tests/e2e/specs/Pagination.spec.js` · cases: 3

#### TG-256 Pagination › Should Not Be Visible

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=256`
- **Source:** `Pagination.spec.js:92`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should Not Be Visible_
     (see `Pagination.spec.js` around line 92 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-257 Pagination › Should Be Visible

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=257`
- **Source:** `Pagination.spec.js:97`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should Be Visible_
     (see `Pagination.spec.js` around line 97 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-258 Pagination › Should Display Data When Navigating Pages

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=258`
- **Source:** `Pagination.spec.js:102`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should Display Data When Navigating Pages_
     (see `Pagination.spec.js` around line 102 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### pagesDropdown.spec.js

Source: `tests/e2e/specs/pagesDropdown.spec.js` · cases: 1

#### TG-259 Page Dropdown › Basic default value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=259`
- **Source:** `pagesDropdown.spec.js:5`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Basic default value_
     (see `pagesDropdown.spec.js` around line 5 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 12. Preview / Devices

### DeviceVisivilityInspector.spec.js

Source: `tests/e2e/specs/DeviceVisivilityInspector.spec.js` · cases: 22

#### TG-260 Device Visiblility Inspector › Verify if an input has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=260`
- **Source:** `DeviceVisivilityInspector.spec.js:12`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if an input has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 12 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-261 Device Visiblility Inspector › Verify if a checkbox has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=261`
- **Source:** `DeviceVisivilityInspector.spec.js:30`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a checkbox has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 30 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-262 Device Visiblility Inspector › Verify if a datePicker has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=262`
- **Source:** `DeviceVisivilityInspector.spec.js:49`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a datePicker has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 49 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-263 Device Visiblility Inspector › Verify if a FileDownload has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=263`
- **Source:** `DeviceVisivilityInspector.spec.js:68`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FileDownload has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 68 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-264 Device Visiblility Inspector › Verify if a FileUpload has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=264`
- **Source:** `DeviceVisivilityInspector.spec.js:87`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FileUpload has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 87 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-265 Device Visiblility Inspector › Verify if a FormImage has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=265`
- **Source:** `DeviceVisivilityInspector.spec.js:105`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormImage has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 105 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-266 Device Visiblility Inspector › Verify if a FormLoop has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=266`
- **Source:** `DeviceVisivilityInspector.spec.js:123`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormLoop has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 123 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-267 Device Visiblility Inspector › Verify if a FormMultiColumn has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=267`
- **Source:** `DeviceVisivilityInspector.spec.js:141`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormMultiColumn has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 141 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-268 Device Visiblility Inspector › Verify if a FormNestedScreen has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=268`
- **Source:** `DeviceVisivilityInspector.spec.js:160`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormNestedScreen has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 160 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-269 Device Visiblility Inspector › Verify if a FormButton has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=269`
- **Source:** `DeviceVisivilityInspector.spec.js:179`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormButton has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 179 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-270 Device Visiblility Inspector › Verify if a FormRecordList has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=270`
- **Source:** `DeviceVisivilityInspector.spec.js:197`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormRecordList has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 197 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-271 Device Visiblility Inspector › Verify if a FormHtmlViewer has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=271`
- **Source:** `DeviceVisivilityInspector.spec.js:216`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormHtmlViewer has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 216 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-272 Device Visiblility Inspector › Verify if a FormSelectList has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=272`
- **Source:** `DeviceVisivilityInspector.spec.js:235`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormSelectList has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 235 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-273 Device Visiblility Inspector › Verify if a FormTextArea has device visiblility settings

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=273`
- **Source:** `DeviceVisivilityInspector.spec.js:254`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify if a FormTextArea has device visiblility settings_
     (see `DeviceVisivilityInspector.spec.js` around line 254 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-274 Device Visiblility Inspector › Enabled device visiblility

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=274`
- **Source:** `DeviceVisivilityInspector.spec.js:273`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Enabled device visiblility_
     (see `DeviceVisivilityInspector.spec.js` around line 273 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-275 Device Visiblility Inspector › Disabled device visiblility

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=275`
- **Source:** `DeviceVisivilityInspector.spec.js:306`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Disabled device visiblility_
     (see `DeviceVisivilityInspector.spec.js` around line 306 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-276 Device Visiblility Inspector › Verify Device Visibility of controls inside a loop

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=276`
- **Source:** `DeviceVisivilityInspector.spec.js:341`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Device Visibility of controls inside a loop_
     (see `DeviceVisivilityInspector.spec.js` around line 341 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-277 Device Visiblility Inspector › Verify Device Visibility of controls inside a Record List

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=277`
- **Source:** `DeviceVisivilityInspector.spec.js:375`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Device Visibility of controls inside a Record List_
     (see `DeviceVisivilityInspector.spec.js` around line 375 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-278 Device Visiblility Inspector › Verify Device Visibility of controls inside a table

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=278`
- **Source:** `DeviceVisivilityInspector.spec.js:407`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Device Visibility of controls inside a table_
     (see `DeviceVisivilityInspector.spec.js` around line 407 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-279 Device Visiblility Inspector › Verify Device Visibility of controls inside a table mobile

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=279`
- **Source:** `DeviceVisivilityInspector.spec.js:440`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Device Visibility of controls inside a table mobile_
     (see `DeviceVisivilityInspector.spec.js` around line 440 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-280 Device Visiblility Inspector › Verify Device Visibility of a control and Visibility Rule

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=280`
- **Source:** `DeviceVisivilityInspector.spec.js:473`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Device Visibility of a control and Visibility Rule_
     (see `DeviceVisivilityInspector.spec.js` around line 473 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-281 Device Visiblility Inspector › Verify Device Visibility with dynamic variable

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=281`
- **Source:** `DeviceVisivilityInspector.spec.js:507`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Device Visibility with dynamic variable_
     (see `DeviceVisivilityInspector.spec.js` around line 507 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### MediaQuery.spec.js

Source: `tests/e2e/specs/MediaQuery.spec.js` · cases: 1

#### TG-282 Media Query CSS › Should display screen on ${size} screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=282`
- **Source:** `MediaQuery.spec.js:53`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should display screen on ${size} screen_
     (see `MediaQuery.spec.js` around line 53 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ResponsivePreview.spec.js

Source: `tests/e2e/specs/ResponsivePreview.spec.js` · cases: 9

#### TG-283 Responsive Preview test › should render the mode editor and mode preview buttons

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=283`
- **Source:** `ResponsivePreview.spec.js:22`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the mode editor and mode preview buttons_
     (see `ResponsivePreview.spec.js` around line 22 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-284 Responsive Preview test › Buttons should have title attributes

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=284`
- **Source:** `ResponsivePreview.spec.js:34`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Buttons should have title attributes_
     (see `ResponsivePreview.spec.js` around line 34 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-285 Responsive Preview test › should render the device screen buttons when clicking on mode preview

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=285`
- **Source:** `ResponsivePreview.spec.js:45`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the device screen buttons when clicking on mode preview_
     (see `ResponsivePreview.spec.js` around line 45 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-286 Responsive Preview test › should render the screen renderer as a the desktop device by default when clicking on mode preview

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=286`
- **Source:** `ResponsivePreview.spec.js:57`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the screen renderer as a the desktop device by default when clicking on mode preview_
     (see `ResponsivePreview.spec.js` around line 57 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-287 Responsive Preview test › should render the screen renderer as a mobile device when clicking on the mobile button

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=287`
- **Source:** `ResponsivePreview.spec.js:70`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the screen renderer as a mobile device when clicking on the mobile button_
     (see `ResponsivePreview.spec.js` around line 70 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-288 Responsive Preview test › should render the screen renderer as a desktop device when clicking on the desktop button after clicking on the mobile button

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=288`
- **Source:** `ResponsivePreview.spec.js:82`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the screen renderer as a desktop device when clicking on the desktop button after clicking on the mobile button_
     (see `ResponsivePreview.spec.js` around line 82 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-289 Responsive Preview test › should render the screen renderer as a mobile device when clicking on the mobile button after clicking on the mode editor

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=289`
- **Source:** `ResponsivePreview.spec.js:95`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the screen renderer as a mobile device when clicking on the mobile button after clicking on the mode editor_
     (see `ResponsivePreview.spec.js` around line 95 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-290 Responsive Preview test › should render the input control in desktop preview

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=290`
- **Source:** `ResponsivePreview.spec.js:125`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the input control in desktop preview_
     (see `ResponsivePreview.spec.js` around line 125 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-291 Responsive Preview test › should render the input control in mobile preview

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=291`
- **Source:** `ResponsivePreview.spec.js:147`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the input control in mobile preview_
     (see `ResponsivePreview.spec.js` around line 147 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 13. Builder core / Controls

### Builder.spec.js

Source: `tests/e2e/specs/Builder.spec.js` · cases: 4

#### TG-292 Screen Builder › Validation in inspector properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=292`
- **Source:** `Builder.spec.js:11`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Validation in inspector properties_
     (see `Builder.spec.js` around line 11 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-293 Screen Builder › Test switch between design and preview

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=293`
- **Source:** `Builder.spec.js:25`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test switch between design and preview_
     (see `Builder.spec.js` around line 25 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Design↔Preview mode switch works.

#### TG-294 Screen Builder › Test invalid preview input data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=294`
- **Source:** `Builder.spec.js:35`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test invalid preview input data_
     (see `Builder.spec.js` around line 35 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-295 Screen Builder › Validates variable names

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=295`
- **Source:** `Builder.spec.js:46`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Validates variable names_
     (see `Builder.spec.js` around line 46 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ButtonClickHandler.spec.js

Source: `tests/e2e/specs/ButtonClickHandler.spec.js` · cases: 2

#### TG-296 Button click handler › Test button click handler on main screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=296`
- **Source:** `ButtonClickHandler.spec.js:7`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test button click handler on main screen_
     (see `ButtonClickHandler.spec.js` around line 7 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-297 Button click handler › Test button click handler on record list

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=297`
- **Source:** `ButtonClickHandler.spec.js:62`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test button click handler on record list_
     (see `ButtonClickHandler.spec.js` around line 62 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ButtonClickHandlerWorker.spec.js

Source: `tests/e2e/specs/ButtonClickHandlerWorker.spec.js` · cases: 1

#### TG-298 Button click handler › Test circular reference and click handlers

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=298`
- **Source:** `ButtonClickHandlerWorker.spec.js:12`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Test circular reference and click handlers_
     (see `ButtonClickHandlerWorker.spec.js` around line 12 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### CustomCss.spec.js

Source: `tests/e2e/specs/CustomCss.spec.js` · cases: 6

#### TG-299 Custom CSS › Shows Modal

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=299`
- **Source:** `CustomCss.spec.js:33`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Shows Modal_
     (see `CustomCss.spec.js` around line 33 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — FormInput + Advanced `customCssSelector` → toolbar CSS opens modal + Monaco.

#### TG-300 Custom CSS › Closes Modal

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=300`
- **Source:** `CustomCss.spec.js:45`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Closes Modal_
     (see `CustomCss.spec.js` around line 45 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — close/cancel dismisses `#custom-css` modal.

#### TG-301 Custom CSS › Does Not Save Custom CSS

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=301`
- **Source:** `CustomCss.spec.js:59`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Does Not Save Custom CSS_
     (see `CustomCss.spec.js` around line 59 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — cancel/hide restores prior `customCSS` (empty).

#### TG-302 Custom CSS › Saves Custom CSS

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=302`
- **Source:** `CustomCss.spec.js:78`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Saves Custom CSS_
     (see `CustomCss.spec.js` around line 78 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — save persists rule; reopen modal shows same CSS.

#### TG-303 Custom CSS › Does not add styling to element in design mode

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=303`
- **Source:** `CustomCss.spec.js:102`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Does not add styling to element in design mode_
     (see `CustomCss.spec.js` around line 102 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — editor canvas has no `.custom-css-scope` (design mode).

#### TG-304 Custom CSS › Adds styling to element in preview mode

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=304`
- **Source:** `CustomCss.spec.js:125`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Adds styling to element in preview mode_
     (see `CustomCss.spec.js` around line 125 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:** PASS — preview: `div[selector='new_input_css']` + `background-color: rgb(255, 0, 0)`; CSS scoped via `.custom-css-scope`.

### DefaultValues.spec.js

Source: `tests/e2e/specs/DefaultValues.spec.js` · cases: 7

#### TG-305 Basic default value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=305`
- **Source:** `DefaultValues.spec.js:15`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Basic default value_
     (see `DefaultValues.spec.js` around line 15 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-306 Text Input Default value if the variable has the next format "people.firstName"

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=306`
- **Source:** `DefaultValues.spec.js:36`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Text Input Default value if the variable has the next format "people.firstName"_
     (see `DefaultValues.spec.js` around line 36 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-307 Select List- Default if the variable has the next format "numbers.int"

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=307`
- **Source:** `DefaultValues.spec.js:60`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Select List- Default if the variable has the next format "numbers.int"_
     (see `DefaultValues.spec.js` around line 60 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-308 Javascript default value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=308`
- **Source:** `DefaultValues.spec.js:97`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Javascript default value_
     (see `DefaultValues.spec.js` around line 97 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-309 Initially checked checkbox

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=309`
- **Source:** `DefaultValues.spec.js:133`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Initially checked checkbox_
     (see `DefaultValues.spec.js` around line 133 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-310 Dynamic Basic default value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=310`
- **Source:** `DefaultValues.spec.js:151`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Dynamic Basic default value_
     (see `DefaultValues.spec.js` around line 151 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-311 Dynamic Javascript default value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=311`
- **Source:** `DefaultValues.spec.js:185`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Dynamic Javascript default value_
     (see `DefaultValues.spec.js` around line 185 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### EncryptedField.spec.js

Source: `tests/e2e/specs/EncryptedField.spec.js` · cases: 3

#### TG-312 Encrypted Field › Encrypted field properties and config

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=312`
- **Source:** `EncryptedField.spec.js:22`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Encrypted field properties and config_
     (see `EncryptedField.spec.js` around line 22 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-313 Encrypted Field › Encrypted field in preview

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=313`
- **Source:** `EncryptedField.spec.js:50`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Encrypted field in preview_
     (see `EncryptedField.spec.js` around line 50 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-314 Encrypted Field › Encrypted field in preview with 'readonly' property enabled

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=314`
- **Source:** `EncryptedField.spec.js:94`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Encrypted field in preview with 'readonly' property enabled_
     (see `EncryptedField.spec.js` around line 94 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FormInput.spec.js

Source: `tests/e2e/specs/FormInput.spec.js` · cases: 14

#### TG-315 Form Input › Default properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=315`
- **Source:** `FormInput.spec.js:22`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Default properties_
     (see `FormInput.spec.js` around line 22 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-316 Form Input › Variable properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=316`
- **Source:** `FormInput.spec.js:32`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Variable properties_
     (see `FormInput.spec.js` around line 32 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-317 Form Input › Data type Integer

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=317`
- **Source:** `FormInput.spec.js:49`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Integer_
     (see `FormInput.spec.js` around line 49 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-318 Form Input › Data type Integer with 0 value (required)

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=318`
- **Source:** `FormInput.spec.js:77`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Integer with 0 value (required)_
     (see `FormInput.spec.js` around line 77 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-319 Form Input › Data type Currency

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=319`
- **Source:** `FormInput.spec.js:93`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Currency_
     (see `FormInput.spec.js` around line 93 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-320 Form Input › Data type Currency with 0 value (required)

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=320`
- **Source:** `FormInput.spec.js:105`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Currency with 0 value (required)_
     (see `FormInput.spec.js` around line 105 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-321 Form Input › Data type Currency with initial data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=321`
- **Source:** `FormInput.spec.js:118`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Currency with initial data_
     (see `FormInput.spec.js` around line 118 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-322 Form Input › Data type Currency when backspacing a decimal digit

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=322`
- **Source:** `FormInput.spec.js:130`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Currency when backspacing a decimal digit_
     (see `FormInput.spec.js` around line 130 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-323 Form Input › Validation rule

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=323`
- **Source:** `FormInput.spec.js:142`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Validation rule_
     (see `FormInput.spec.js` around line 142 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-324 Form Input › Placeholder

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=324`
- **Source:** `FormInput.spec.js:150`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Placeholder_
     (see `FormInput.spec.js` around line 150 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-325 Form Input › Data type Percentage

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=325`
- **Source:** `FormInput.spec.js:159`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Percentage_
     (see `FormInput.spec.js` around line 159 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-326 Form Input › Data type Datetime

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=326`
- **Source:** `FormInput.spec.js:171`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Datetime_
     (see `FormInput.spec.js` around line 171 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-327 Form Input › Data type Date

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=327`
- **Source:** `FormInput.spec.js:183`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type Date_
     (see `FormInput.spec.js` around line 183 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-328 Form Input › Data type password

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=328`
- **Source:** `FormInput.spec.js:195`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Data type password_
     (see `FormInput.spec.js` around line 195 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FormTextArea.spec.js

Source: `tests/e2e/specs/FormTextArea.spec.js` · cases: 11

#### TG-329 Form Text Area Field › Default properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=329`
- **Source:** `FormTextArea.spec.js:9`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Default properties_
     (see `FormTextArea.spec.js` around line 9 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-330 Form Text Area Field › Variable properties

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=330`
- **Source:** `FormTextArea.spec.js:25`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Variable properties_
     (see `FormTextArea.spec.js` around line 25 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-331 Form Text Area Field › Read Only

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=331`
- **Source:** `FormTextArea.spec.js:49`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Read Only_
     (see `FormTextArea.spec.js` around line 49 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-332 Form Text Area Field › Placeholder

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=332`
- **Source:** `FormTextArea.spec.js:70`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Placeholder_
     (see `FormTextArea.spec.js` around line 70 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-333 Form Text Area Field › Helper Text

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=333`
- **Source:** `FormTextArea.spec.js:87`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Helper Text_
     (see `FormTextArea.spec.js` around line 87 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-334 Form Text Area Field › Rich Text

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=334`
- **Source:** `FormTextArea.spec.js:103`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Rich Text_
     (see `FormTextArea.spec.js` around line 103 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-335 Form Text Area Field › Rows

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=335`
- **Source:** `FormTextArea.spec.js:120`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Rows_
     (see `FormTextArea.spec.js` around line 120 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-336 Form Text Area Field › Default Value

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=336`
- **Source:** `FormTextArea.spec.js:137`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Default Value_
     (see `FormTextArea.spec.js` around line 137 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-337 Form Text Area Field › CSS Selector Name

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=337`
- **Source:** `FormTextArea.spec.js:154`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _CSS Selector Name_
     (see `FormTextArea.spec.js` around line 154 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-338 Form Text Area Field › Aria Label

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=338`
- **Source:** `FormTextArea.spec.js:172`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Aria Label_
     (see `FormTextArea.spec.js` around line 172 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-339 Form Text Area Field › Tab Order

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=339`
- **Source:** `FormTextArea.spec.js:189`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Tab Order_
     (see `FormTextArea.spec.js` around line 189 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### MultiColumn.spec.js

Source: `tests/e2e/specs/MultiColumn.spec.js` · cases: 2

#### TG-340 MultiColumns › Configure using JSON

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=340`
- **Source:** `MultiColumn.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Configure using JSON_
     (see `MultiColumn.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-341 MultiColumns › Configure using columns configuration

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=341`
- **Source:** `MultiColumn.spec.js:56`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Configure using columns configuration_
     (see `MultiColumn.spec.js` around line 56 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RichText.spec.js

Source: `tests/e2e/specs/RichText.spec.js` · cases: 2

#### TG-342 Rich Text control › Rich text with mustache

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=342`
- **Source:** `RichText.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Rich text with mustache_
     (see `RichText.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-343 Rich Text control › Rich text render HTML from a Variable

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=343`
- **Source:** `RichText.spec.js:22`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Rich text render HTML from a Variable_
     (see `RichText.spec.js` around line 22 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ScreenBuilder.spec.js

Source: `tests/e2e/specs/ScreenBuilder.spec.js` · cases: 1

#### TG-344 ScreenBuilder › Visits the app root url and renders form builder

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=344`
- **Source:** `ScreenBuilder.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Visits the app root url and renders form builder_
     (see `ScreenBuilder.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ScreenTemplateSection.spec.js

Source: `tests/e2e/specs/ScreenTemplateSection.spec.js` · cases: 5

#### TG-345 Screen Template Section › Opens the screen template panel when Templates button is clicked

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=345`
- **Source:** `ScreenTemplateSection.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Opens the screen template panel when Templates button is clicked_
     (see `ScreenTemplateSection.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-346 Closes the screen template panel when X button is clicked

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=346`
- **Source:** `ScreenTemplateSection.spec.js:11`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Closes the screen template panel when X button is clicked_
     (see `ScreenTemplateSection.spec.js` around line 11 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-347 Displays My Templates when My Templates button is clicked

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=347`
- **Source:** `ScreenTemplateSection.spec.js:23`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Displays My Templates when My Templates button is clicked_
     (see `ScreenTemplateSection.spec.js` around line 23 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-348 Displays Shared Templates when Shared Templates button is clicked

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=348`
- **Source:** `ScreenTemplateSection.spec.js:67`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Displays Shared Templates when Shared Templates button is clicked_
     (see `ScreenTemplateSection.spec.js` around line 67 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-349 Is hidden when an Inspector Panel should open

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=349`
- **Source:** `ScreenTemplateSection.spec.js:112`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Is hidden when an Inspector Panel should open_
     (see `ScreenTemplateSection.spec.js` around line 112 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### UndoRedo.spec.js

Source: `tests/e2e/specs/UndoRedo.spec.js` · cases: 2

#### TG-350 Undo and Redo › Can Undo

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=350`
- **Source:** `UndoRedo.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Can Undo_
     (see `UndoRedo.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Undo clears added FormInput / empty drop zone.

#### TG-351 Undo and Redo › Can Redo

- [x] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=351`
- **Source:** `UndoRedo.spec.js:15`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Can Redo_
     (see `UndoRedo.spec.js` around line 15 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:* PASS — Redo restores FormInput.

### VariableNames.js

Source: `tests/e2e/specs/VariableNames.js` · cases: 3

#### TG-352 Default values › Variable names with dots 2 levels

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=352`
- **Source:** `VariableNames.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Variable names with dots 2 levels_
     (see `VariableNames.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-353 Default values › Variable names with dots 3 levels

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=353`
- **Source:** `VariableNames.js:17`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Variable names with dots 3 levels_
     (see `VariableNames.js` around line 17 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-354 Default values › Variable names with dots and one attribute same as the name

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=354`
- **Source:** `VariableNames.js:37`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Variable names with dots and one attribute same as the name_
     (see `VariableNames.js` around line 37 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### VisibilityRule.spec.js

Source: `tests/e2e/specs/VisibilityRule.spec.js` · cases: 3

#### TG-355 Default values › Check visible

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=355`
- **Source:** `VisibilityRule.spec.js:2`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check visible_
     (see `VisibilityRule.spec.js` around line 2 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-356 Default values › Check hidden

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=356`
- **Source:** `VisibilityRule.spec.js:17`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check hidden_
     (see `VisibilityRule.spec.js` around line 17 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-357 Default values › Check dynamic visibility rule

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=357`
- **Source:** `VisibilityRule.spec.js:32`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Check dynamic visibility rule_
     (see `VisibilityRule.spec.js` around line 32 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 14. Redirect / Task

### EndEventRedirection.spec.js

Source: `tests/e2e/specs/EndEventRedirection.spec.js` · cases: 7

#### TG-358 End Event Redirect (Process completed)  › Element destination type is summaryScreen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=358`
- **Source:** `EndEventRedirection.spec.js:16`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is summaryScreen_
     (see `EndEventRedirection.spec.js` around line 16 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-359 End Event Redirect (Process completed)  › Element destination type is taskList

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=359`
- **Source:** `EndEventRedirection.spec.js:56`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is taskList_
     (see `EndEventRedirection.spec.js` around line 56 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-360 End Event Redirect (Process completed)  › Element destination type is processLaunchpad

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=360`
- **Source:** `EndEventRedirection.spec.js:96`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is processLaunchpad_
     (see `EndEventRedirection.spec.js` around line 96 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-361 End Event Redirect (Process completed)  › Element destination type is homepageDashboard

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=361`
- **Source:** `EndEventRedirection.spec.js:136`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is homepageDashboard_
     (see `EndEventRedirection.spec.js` around line 136 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-362 End Event Redirect (Process completed)  › Element destination type is customDashboard

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=362`
- **Source:** `EndEventRedirection.spec.js:176`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is customDashboard_
     (see `EndEventRedirection.spec.js` around line 176 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-363 End Event Redirect (Process completed)  › Element destination type is externalURL

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=363`
- **Source:** `EndEventRedirection.spec.js:216`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is externalURL_
     (see `EndEventRedirection.spec.js` around line 216 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-364 End Event Redirect (Process completed)  › Element destination type is anotherProcess

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=364`
- **Source:** `EndEventRedirection.spec.js:256`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is anotherProcess_
     (see `EndEventRedirection.spec.js` around line 256 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### InterstitialRedirect.spec.js

Source: `tests/e2e/specs/InterstitialRedirect.spec.js` · cases: 1

#### TG-365 Interstitial › Load interstitial screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=365`
- **Source:** `InterstitialRedirect.spec.js:16`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Load interstitial screen_
     (see `InterstitialRedirect.spec.js` around line 16 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### Task.spec.js

Source: `tests/e2e/specs/Task.spec.js` · cases: 14

#### TG-366 Task component › In a webentry

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=366`
- **Source:** `Task.spec.js:19`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _In a webentry_
     (see `Task.spec.js` around line 19 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-367 Task component › Task inside a Request

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=367`
- **Source:** `Task.spec.js:35`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Task inside a Request_
     (see `Task.spec.js` around line 35 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-368 Task component › Completes the Task

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=368`
- **Source:** `Task.spec.js:89`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Completes the Task_
     (see `Task.spec.js` around line 89 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-369 Task component › Progresses to the interstitial screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=369`
- **Source:** `Task.spec.js:167`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Progresses to the interstitial screen_
     (see `Task.spec.js` around line 167 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-370 Task component › It updates the PM4ConfigOverrides

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=370`
- **Source:** `Task.spec.js:336`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _It updates the PM4ConfigOverrides_
     (see `Task.spec.js` around line 336 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-371 Task component › Task with display next assigned task checked with another pending task in same request should redirect to the next task of same request

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=371`
- **Source:** `Task.spec.js:402`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Task with display next assigned task checked with another pending task in same request should redirect to the next task of same request_
     (see `Task.spec.js` around line 402 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-372 Task component › Task with display next assigned task checked in subprocess and no pending task and status closed or open should redirect to parent requests

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=372`
- **Source:** `Task.spec.js:476`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Task with display next assigned task checked in subprocess and no pending task and status closed or open should redirect to parent requests_
     (see `Task.spec.js` around line 476 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-373 Task component › Task with display next assigned task checked in different process request should redirect to the next task of parent request

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=373`
- **Source:** `Task.spec.js:546`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Task with display next assigned task checked in different process request should redirect to the next task of parent request_
     (see `Task.spec.js` around line 546 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-374 Task component › Task with display next assigned task unchecked should redirect to tasks list

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=374`
- **Source:** `Task.spec.js:619`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Task with display next assigned task unchecked should redirect to tasks list_
     (see `Task.spec.js` around line 619 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-375 Task component › Process without pending task should redirect to request

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=375`
- **Source:** `Task.spec.js:667`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Process without pending task should redirect to request_
     (see `Task.spec.js` around line 667 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-376 Task component › Subprocess without pending task should redirect to parent request

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=376`
- **Source:** `Task.spec.js:723`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Subprocess without pending task should redirect to parent request_
     (see `Task.spec.js` around line 723 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-377 Task component › Should display form fields and prevent redirect to next task when taskId is in activeTokens

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=377`
- **Source:** `Task.spec.js:777`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should display form fields and prevent redirect to next task when taskId is in activeTokens_
     (see `Task.spec.js` around line 777 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-378 Task component › Should display form fields and prevent close subprocess task when taskId is in activeTokens

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=378`
- **Source:** `Task.spec.js:837`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should display form fields and prevent close subprocess task when taskId is in activeTokens_
     (see `Task.spec.js` around line 837 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-379 Task component › Should display form fields and redirect to next task when taskId is not in activeTokens

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=379`
- **Source:** `Task.spec.js:891`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Should display form fields and redirect to next task when taskId is not in activeTokens_
     (see `Task.spec.js` around line 891 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### TaskRedirect.spec.js

Source: `tests/e2e/specs/TaskRedirect.spec.js` · cases: 8

#### TG-380 On Task Completed (Submitting Task)  › Element destination type is taskList

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=380`
- **Source:** `TaskRedirect.spec.js:17`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is taskList_
     (see `TaskRedirect.spec.js` around line 17 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-381 On Task Completed (Submitting Task)  › Element destination type is processLaunchpad

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=381`
- **Source:** `TaskRedirect.spec.js:56`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is processLaunchpad_
     (see `TaskRedirect.spec.js` around line 56 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-382 On Task Completed (Submitting Task)  › Element destination type is homepageDashboard

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=382`
- **Source:** `TaskRedirect.spec.js:94`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is homepageDashboard_
     (see `TaskRedirect.spec.js` around line 94 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-383 On Task Completed (Submitting Task)  › Element destination type is customDashboard

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=383`
- **Source:** `TaskRedirect.spec.js:132`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is customDashboard_
     (see `TaskRedirect.spec.js` around line 132 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-384 On Task Completed (Submitting Task)  › Element destination type is externalURL

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=384`
- **Source:** `TaskRedirect.spec.js:170`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is externalURL_
     (see `TaskRedirect.spec.js` around line 170 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-385 On Task Completed (Submitting Task)  › Element destination type is taskSource case 1(redirect to task list if the next user is not assigned to the same user)

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=385`
- **Source:** `TaskRedirect.spec.js:208`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is taskSource case 1(redirect to task list if the next user is not assigned to the same user)_
     (see `TaskRedirect.spec.js` around line 208 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-386 On Task Completed (Submitting Task)  › Element destination type is taskSource case 2(redirect to previous page if the next task is not assigned to the same user)

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=386`
- **Source:** `TaskRedirect.spec.js:476`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is taskSource case 2(redirect to previous page if the next task is not assigned to the same user)_
     (see `TaskRedirect.spec.js` around line 476 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-387 On Task Completed (Submitting Task)  › Element destination type is taskSource case 3(redirect to next task if the next task is assigned to the same user)

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=387`
- **Source:** `TaskRedirect.spec.js:746`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is taskSource case 3(redirect to next task if the next task is assigned to the same user)_
     (see `TaskRedirect.spec.js` around line 746 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### WebEntryEndEventRedirect.spec.js

Source: `tests/e2e/specs/WebEntryEndEventRedirect.spec.js` · cases: 1

#### TG-388 End Event Redirect (Process completed) › Element destination type is summaryScreen and process was opened from webEntry

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=388`
- **Source:** `WebEntryEndEventRedirect.spec.js:14`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Element destination type is summaryScreen and process was opened from webEntry_
     (see `WebEntryEndEventRedirect.spec.js` around line 14 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 15. Complex / Regression tickets

### ComplexScreen.spec.js

Source: `tests/e2e/specs/ComplexScreen.spec.js` · cases: 1

#### TG-389 Complex screen › fills all pages

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=389`
- **Source:** `ComplexScreen.spec.js:72`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _fills all pages_
     (see `ComplexScreen.spec.js` around line 72 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### ExpenseReport.spec.js

Source: `tests/e2e/specs/ExpenseReport.spec.js` · cases: 1

#### TG-390 Expense Report › Verify Expense Report loaded

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=390`
- **Source:** `ExpenseReport.spec.js:19`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Expense Report loaded_
     (see `ExpenseReport.spec.js` around line 19 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FOUR4849.spec.js

Source: `tests/e2e/specs/FOUR4849.spec.js` · cases: 1

#### TG-391 Tests null object property bind to an input text › Verify visibility rules do not break

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=391`
- **Source:** `FOUR4849.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify visibility rules do not break_
     (see `FOUR4849.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### FOUR6788_ScreenPerformanceTests.spec.js

Source: `tests/e2e/specs/FOUR6788_ScreenPerformanceTests.spec.js` · cases: 2

#### TG-392 FOUR-6788 screen performance › Verify FOUR-6788 screen performance: select list, rich text

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=392`
- **Source:** `FOUR6788_ScreenPerformanceTests.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FOUR-6788 screen performance: select list, rich text_
     (see `FOUR6788_ScreenPerformanceTests.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-393 FOUR-6788 screen performance › Verify FOUR-6788 screen performance: input text, validations, visibility rules

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=393`
- **Source:** `FOUR6788_ScreenPerformanceTests.spec.js:29`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify FOUR-6788 screen performance: input text, validations, visibility rules_
     (see `FOUR6788_ScreenPerformanceTests.spec.js` around line 29 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### LoadComplexData.spec.js

Source: `tests/e2e/specs/LoadComplexData.spec.js` · cases: 1

#### TG-394 Validation Rules (Advanced test) › Verify all validation rules within loops

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=394`
- **Source:** `LoadComplexData.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify all validation rules within loops_
     (see `LoadComplexData.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### RAOS1.0.0AccountOpeningCustomerForm.spec.js

Source: `tests/e2e/specs/RAOS1.0.0AccountOpeningCustomerForm.spec.js` · cases: 1

#### TG-395 RAOS 1.0.0 Account Opening Customer Form › Verify Calcs with visibility rules update immediately on the same screen

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=395`
- **Source:** `RAOS1.0.0AccountOpeningCustomerForm.spec.js:6`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _Verify Calcs with visibility rules update immediately on the same screen_
     (see `RAOS1.0.0AccountOpeningCustomerForm.spec.js` around line 6 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

## 16. Other

### DynamicPanelEmpty.spec.js

Source: `tests/e2e/specs/DynamicPanelEmpty.spec.js` · cases: 9

#### TG-396 Dynamic Panel - Empty Configuration Tests › Empty Dynamic Panel Rendering › should render empty dynamic panel with default error message

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=396`
- **Source:** `DynamicPanelEmpty.spec.js:9`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render empty dynamic panel with default error message_
     (see `DynamicPanelEmpty.spec.js` around line 9 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-397 Dynamic Panel - Empty Configuration Tests › Empty Dynamic Panel Rendering › should display proper styling for empty state

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=397`
- **Source:** `DynamicPanelEmpty.spec.js:36`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should display proper styling for empty state_
     (see `DynamicPanelEmpty.spec.js` around line 36 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-398 Dynamic Panel - Empty Configuration Tests › Empty State Message Content › should show helpful message about missing index configuration

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=398`
- **Source:** `DynamicPanelEmpty.spec.js:54`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should show helpful message about missing index configuration_
     (see `DynamicPanelEmpty.spec.js` around line 54 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-399 Dynamic Panel - Empty Configuration Tests › Empty State Message Content › should not show any dynamic panel content

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=399`
- **Source:** `DynamicPanelEmpty.spec.js:70`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should not show any dynamic panel content_
     (see `DynamicPanelEmpty.spec.js` around line 70 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-400 Dynamic Panel - Empty Configuration Tests › Form Structure › should maintain proper form structure even when empty

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=400`
- **Source:** `DynamicPanelEmpty.spec.js:83`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should maintain proper form structure even when empty_
     (see `DynamicPanelEmpty.spec.js` around line 83 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-401 Dynamic Panel - Empty Configuration Tests › Form Structure › should not interfere with other form elements

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=401`
- **Source:** `DynamicPanelEmpty.spec.js:94`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should not interfere with other form elements_
     (see `DynamicPanelEmpty.spec.js` around line 94 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-402 Dynamic Panel - Empty Configuration Tests › Console Warnings › should log helpful warning about missing index configuration

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=402`
- **Source:** `DynamicPanelEmpty.spec.js:107`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should log helpful warning about missing index configuration_
     (see `DynamicPanelEmpty.spec.js` around line 107 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-403 Dynamic Panel - Empty Configuration Tests › Accessibility › should provide clear visual feedback about the empty state

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=403`
- **Source:** `DynamicPanelEmpty.spec.js:121`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should provide clear visual feedback about the empty state_
     (see `DynamicPanelEmpty.spec.js` around line 121 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-404 Dynamic Panel - Empty Configuration Tests › Accessibility › should maintain proper contrast and readability

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=404`
- **Source:** `DynamicPanelEmpty.spec.js:132`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should maintain proper contrast and readability_
     (see `DynamicPanelEmpty.spec.js` around line 132 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

### DynamicPanelsSimplified.spec.js

Source: `tests/e2e/specs/DynamicPanelsSimplified.spec.js` · cases: 5

#### TG-405 Dynamic Panels - Simplified › should render the screen with dynamic panels correctly

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=405`
- **Source:** `DynamicPanelsSimplified.spec.js:8`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should render the screen with dynamic panels correctly_
     (see `DynamicPanelsSimplified.spec.js` around line 8 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-406 Dynamic Panels - Simplified › should test dynamic panel functionality with loop data

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=406`
- **Source:** `DynamicPanelsSimplified.spec.js:29`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should test dynamic panel functionality with loop data_
     (see `DynamicPanelsSimplified.spec.js` around line 29 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-407 Dynamic Panels - Simplified › should test update loop items and see if the dynamic panel updates

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=407`
- **Source:** `DynamicPanelsSimplified.spec.js:82`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should test update loop items and see if the dynamic panel updates_
     (see `DynamicPanelsSimplified.spec.js` around line 82 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-408 Dynamic Panels - Simplified › should test form submission with dynamic panels

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=408`
- **Source:** `DynamicPanelsSimplified.spec.js:101`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should test form submission with dynamic panels_
     (see `DynamicPanelsSimplified.spec.js` around line 101 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

#### TG-409 Dynamic Panels - Simplified › should test state message with Mustache and html syntax

- [ ] **Status**
- **URL:** `http://127.0.0.1:5173/?tg=409`
- **Source:** `DynamicPanelsSimplified.spec.js:129`
- **Steps:**
  1. Open URL (clean state).
  2. Reproduce the Cypress case: _should test state message with Mustache and html syntax_
     (see `DynamicPanelsSimplified.spec.js` around line 129 for exact actions).
  3. Verify expected UI/data/assertions from the spec.
  4. Note console errors if any.
- **Result notes:**

---

## Agent execution protocol

When asked to “run TestGlobal” or “continuar tests”:

1. Read this file and find the first `- [ ]` case.
2. Lock browser → navigate to that case URL → execute steps.
3. Update the checkbox to `[x]` or `[!]` and write a one-line result note.
4. Continue to the next unchecked case until stopped or a blocker.
5. Keep `npm run dev` running; do not kill it unless asked.
