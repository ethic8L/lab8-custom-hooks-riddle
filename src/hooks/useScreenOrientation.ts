import { useEffect, useState } from 'react';
import { useWindowDimensions, ViewStyle, ImageStyle } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';

export function useScreenOrientation() {
  const { width, height } = useWindowDimensions();
  const [orientation, setOrientation] = useState<ScreenOrientation.Orientation>(
    ScreenOrientation.Orientation.PORTRAIT_UP
  );

  useEffect(() => {
    let subscription: ScreenOrientation.Subscription | undefined;

    (async () => {
      const current = await ScreenOrientation.getOrientationAsync();
      setOrientation(current);
      subscription = ScreenOrientation.addOrientationChangeListener((event) => {
        setOrientation(event.orientationInfo.orientation);
      });
    })();

    return () => {
      subscription?.remove();
    };
  }, []);

  const isLandscape =
    width > height ||
    orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
    orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT;

  const containerLayoutStyle: ViewStyle = {
    flexDirection: isLandscape ? 'row' : 'column',
    alignItems: isLandscape ? 'center' : 'stretch',
    justifyContent: 'space-between',
    gap: 16,
  };

  const contentColumnStyle: ViewStyle = {
    flex: 1,
  };

  const hintImageStyle: ImageStyle = isLandscape
    ? {
        width: 220,
        height: 170,
        borderRadius: 12,
      }
    : {
        width: '100%',
        height: 180,
        borderRadius: 12,
        marginBottom: 12,
      };

  return {
    isLandscape,
    orientation,
    containerLayoutStyle,
    contentColumnStyle,
    hintImageStyle,
  };
}