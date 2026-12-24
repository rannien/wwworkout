import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import ShareCard, { SHARE_IMAGE_SIZE } from '@/app/components/ShareCard';
import { getExerciseById } from '@/lib/exerciseDb';
import { exerciseTraits } from '@/lib/exerciseSummary';

const contentType = 'image/png';

export function generateImageMetadata({ params }: { params: { id: string } }) {
  const exercise = getExerciseById(params.id);
  if (!exercise) {
    return [];
  }
  return [{ id: 'card', alt: `${exercise.name}: ${exerciseTraits(exercise)}`, size: SHARE_IMAGE_SIZE, contentType }];
}

export default async function OpenGraphImage({ params }: { params: Promise<{ id: string }> }) {
  const exercise = getExerciseById((await params).id);
  if (!exercise) {
    notFound();
  }

  return new ImageResponse(
    <ShareCard
      headline={exercise.name}
      subline={`${exercise.mechanics} ${exercise.movement_pattern} movement`}
      footer={exercise.muscle_groups.join('  ·  ')}
    />,
    SHARE_IMAGE_SIZE,
  );
}
