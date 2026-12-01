import type { PickedPriorityShownOnTaskIn, PickedPriorityShownOnTaskOut } from './models.ts';
import { handlePickedPriorityShownOnTask } from './handlePickedPriorityShownOnTask.ts';

type PriorityCase = { event: PickedPriorityShownOnTaskIn['event']; priority: 'low' | 'normal' | 'high' };

const priorityCases: PriorityCase[] = [
  { event: 'priorityLeftAtDefault', priority: 'normal' },
  { event: 'pickedPriorityShown', priority: 'low' },
  { event: 'pickedPriorityShown', priority: 'normal' },
  { event: 'pickedPriorityShown', priority: 'high' },
];

function buildInput(arg: { testCase: PriorityCase }): PickedPriorityShownOnTaskIn {
  return { event: arg.testCase.event, data: { priority: arg.testCase.priority } };
}

function expectedOutput(arg: { testCase: PriorityCase }): PickedPriorityShownOnTaskOut {
  return { next: 'stay', shows: { priority: arg.testCase.priority } };
}

function assertSameOutput(arg: { actual: PickedPriorityShownOnTaskOut; expected: PickedPriorityShownOnTaskOut; label: string }): void {
  const actualText = JSON.stringify(arg.actual);
  const expectedText = JSON.stringify(arg.expected);
  if (actualText !== expectedText) {
    throw new Error(`${arg.label}: expected ${expectedText}, got ${actualText}`);
  }
}

async function runPriorityCase(arg: { testCase: PriorityCase }): Promise<void> {
  const input = buildInput({ testCase: arg.testCase });
  const actual = await handlePickedPriorityShownOnTask(input);
  assertSameOutput({
    actual,
    expected: expectedOutput({ testCase: arg.testCase }),
    label: `${arg.testCase.event}/${arg.testCase.priority}`,
  });
}

for (const testCase of priorityCases) {
  await runPriorityCase({ testCase });
}
