import { ImageResponse } from 'next/og';
import ShareCard, { SHARE_IMAGE_SIZE } from '@/app/components/ShareCard';
import { getAllExercises, getUniqueMovementPatterns, getUniqueMuscleGroups } from '@/lib/exerciseDb';
import { SITE_NAME } from '@/lib/site';

export const alt = `${SITE_NAME} exercise database: search and filter by muscle group, mechanics and movement pattern`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <ShareCard
      headline="Exercise database"
      subline={`Search and filter all ${getAllExercises().length} exercises.`}
      footer={`${getUniqueMuscleGroups().length} muscle groups  ·  ${getUniqueMovementPatterns().length} movement patterns  ·  compound & isolation`}
    />,
    size,
  );
}
