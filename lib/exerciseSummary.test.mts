import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { exerciseDescription, exerciseTraits } from './exerciseSummary.ts';

const curl = {
  name: 'Curl',
  mechanics: 'isolation',
  movement_pattern: 'pull',
  muscle_groups: ['biceps'],
};

describe('exerciseTraits', () => {
  it('names a single muscle after "the"', () => {
    const traits = exerciseTraits(curl);

    assert.equal(traits, 'isolation pull movement for the biceps');
  });

  it('joins two muscles with "and" and no comma', () => {
    const traits = exerciseTraits({
      ...curl,
      mechanics: 'compound',
      movement_pattern: 'squat',
      muscle_groups: ['quadriceps', 'glutes'],
    });

    assert.equal(traits, 'compound squat movement for the quadriceps and glutes');
  });

  it('joins three or more muscles with an Oxford comma', () => {
    const traits = exerciseTraits({ ...curl, muscle_groups: ['chest', 'triceps', 'shoulders'] });

    assert.equal(traits, 'isolation pull movement for the chest, triceps, and shoulders');
  });
});

describe('exerciseDescription', () => {
  it('prefixes the name and ends with the call to action', () => {
    const description = exerciseDescription(curl);

    assert.equal(
      description,
      'Curl: isolation pull movement for the biceps. See its target muscles, a form-video search and similar exercises.',
    );
  });
});
