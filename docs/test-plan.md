# Software Test Plan

## 1. Objective

Verify that LifeOS v0.1.0 satisfies its functional
and non-functional requirements.

## 2. Testing Strategy

The project will use:

- Unit testing.
- Integration testing.
- Functional testing.
- Acceptance testing.
- Regression testing.

Initial tests will be performed manually or with
simple JavaScript assertions.

## 3. Test Environment

- Windows development environment.
- Visual Studio Code.
- Desktop web browser.
- iPhone with Safari.
- Installed progressive web application.
- Online and offline environments.

## 4. Test Cases

| ID     | Test Case                            | Expected Result                                       |
| ------ | ------------------------------------ | ----------------------------------------------------- |
| TC-001 | Open the application                 | Current local date is displayed.                      |
| TC-002 | Select a day type                    | Correct daily goals are generated.                    |
| TC-003 | Record activity duration             | Actual minutes are recorded.                          |
| TC-004 | Record zero minutes                  | Zero is preserved as a valid value.                   |
| TC-005 | Leave a value empty                  | Missing data remains unrecorded.                      |
| TC-006 | Mark a goal as not applicable        | The goal does not affect progress.                    |
| TC-007 | Exceed an activity target            | Completion is capped at 100%.                         |
| TC-008 | Calculate overnight sleep            | Correct estimated duration is returned.               |
| TC-009 | Calculate wake-up latency            | Correct duration is returned.                         |
| TC-010 | Change habit experiment phase        | Correct limits are applied.                           |
| TC-011 | Close and reopen the application     | Saved data is restored.                               |
| TC-012 | Modify goal templates                | Historical goals remain unchanged.                    |
| TC-013 | Edit a historical record             | The correct record is updated.                        |
| TC-014 | Export a JSON backup                 | A valid backup file is generated.                     |
| TC-015 | Restore a valid backup               | Records are recovered correctly.                      |
| TC-016 | Import an invalid backup             | Existing data remains intact.                         |
| TC-017 | Open the application offline         | Core functionality remains available.                 |
| TC-018 | Install on the iPhone                | The application opens from the home screen.           |
| TC-019 | Generate a progress report           | Private notes are excluded by default.                |
| TC-020 | Measure registration time            | Routine registration takes approximately two minutes. |
| TC-021 | Review the public repository         | No personal records are exposed.                      |
| TC-022 | Change day type after recording data | Existing data is not silently overwritten.            |
| TC-023 | Update the application               | Existing records remain available.                    |
| TC-024 | Select a rest day                    | No mandatory study goals are generated.               |

## 5. Test Status

Each test case may have one of the following states:

- Not executed.
- Passed.
- Failed.
- Blocked.

## 6. Release Criteria

The release must not contain known critical defects
related to:

- Data loss.
- Privacy.
- Incorrect goal generation.
- Incorrect metric calculations.
- Backup and restoration.
- Offline operation.

All required acceptance tests must pass before
publishing v0.1.0.
