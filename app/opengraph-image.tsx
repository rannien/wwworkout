import { ImageResponse } from 'next/og';
import ShareCard, { SHARE_IMAGE_SIZE } from '@/app/components/ShareCard';
import { getAllExercises, getUniqueMovementPatterns, getUniqueMuscleGroups } from '@/lib/exerciseDb';
import { SITE_NAME } from '@/lib/site';

export const alt = `${SITE_NAME}: pick a muscle, get every exercise that hits it`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const catalogueStats = [
    `${getAllExercises().length} exercises`,
    `${getUniqueMuscleGroups().length} muscle groups`,
    `${getUniqueMovementPatterns().length} movement patterns`,
  ].join('  ·  ');

  return new ImageResponse(
    <ShareCard headline="Pick a muscle." subline="Get every exercise that hits it." footer={catalogueStats} />,
    size,
  );
}
