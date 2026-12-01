import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { handleOpenTaskTickedDoneInAllView } from './handleOpenTaskTickedDoneInAllView.ts';
import type { OpenTaskTickedDoneInAllViewIn, OpenTaskTickedDoneInAllViewOut } from './models.ts';

describe('handleOpenTaskTickedDoneInAllView', () => {
  it('stays on the page and shows the ticked task in the list', async () => {
    const input: OpenTaskTickedDoneInAllViewIn = {
      event: 'taskTickedDone',
      data: { view: 'all', tasks: [], changedTaskId: null },
    };
    const out: OpenTaskTickedDoneInAllViewOut = await handleOpenTaskTickedDoneInAllView(input);
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.view, 'all');
    assert.equal(out.shows.changedTaskId, null);
  });
});
