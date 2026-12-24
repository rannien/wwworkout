import type { Exercise } from './exerciseDb.ts';

type SummarizedExercise = Pick<Exercise, 'name' | 'mechanics' | 'movement_pattern' | 'muscle_groups'>;

const muscleList = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

export function exerciseTraits(exercise: SummarizedExercise): string {
  return `${exercise.mechanics} ${exercise.movement_pattern} movement for the ${muscleList.format(exercise.muscle_groups)}`;
}

export function exerciseDescription(exercise: SummarizedExercise): string {
  return `${exercise.name}: ${exerciseTraits(exercise)}. See its target muscles, a form-video search and similar exercises.`;
}
