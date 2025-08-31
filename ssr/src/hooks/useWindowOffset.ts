import { useSelector } from '@tramvai/state';

type UseWindowOffsetParams = {
  windowWidth: number;
  windowHeight: number;
};

export const useWindowOffset = (): UseWindowOffsetParams => {
  const { width, height } = useSelector('media', ({ media }) => media);
  return {
    windowWidth: width,
    windowHeight: height,
  };
};
