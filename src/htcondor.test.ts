import { formatQDate, formatJobStatusString, showModal } from "./htcondor";

test("formatQDate converts seconds to ISO timestamp", () => {
  expect(formatQDate(1234)).toMatch(/1969-12-31T17:20:34.000-07:00 (.* ago)/);
});

describe("formatJobStatusString", () => {
  it.each([
    [1, "Idle"],
    [2, "Running"],
    [3, "Removed"],
    [4, "Completed"],
    [5, "Held"],
    [6, "Transferring Output"],
    [7, "Suspended"],
  ])("input is %d returns %s", (number, expected) => {
    expect(formatJobStatusString(number)).toBe(expected);
  });
});

jest.mock("bootstrap", () => ({
  Modal: jest.fn(() => ({show: jest.fn()})),
}));

test("job details preserve literal text and bold field labels", () => {
  document.body.innerHTML = '<div id="details-body"></div>';
  const body = document.getElementById("details-body");
  const reason = "Failed <function directory @123> & retry";
  showModal({HoldReason: reason, "A<B>": 0});

  expect(body.querySelectorAll("p")).toHaveLength(2);
  expect(body.querySelector("strong").textContent).toBe("HoldReason:");
  expect(body.firstChild.textContent).toBe("HoldReason: " + reason);
  expect(body.lastChild.textContent).toBe("A<B>: 0");

  showModal(null);
  expect(body.textContent).toBe("Error finding job details");
});
