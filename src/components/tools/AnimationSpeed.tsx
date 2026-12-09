import { Flex, Slider, SliderFilledTrack, SliderMark, SliderThumb, SliderTrack, Text } from '@chakra-ui/react';
import { useElementsContext } from '@peach/contexts';
import { useEffect, useState } from 'react';

const SPEEDS = [0, 0.01, 0.1, 0.2, 0.5, 1, 1.5, 2];

export default function AnimationSpeed() {
  const { spineAnimations } = useElementsContext();
  const [speedIndex, setSpeedIndex] = useState(SPEEDS.indexOf(1));
  const speed = SPEEDS[speedIndex];

  useEffect(() => {
    for (const spine of Object.values(spineAnimations)) {
      spine.state.timeScale = speed;
    }
  }, [spineAnimations, speed]);

  return (
    <Flex marginLeft="auto" alignItems="center" gap={3} paddingX={3}>
      <Text fontSize="xs" whiteSpace="nowrap" minW="76px">
        Speed: {speed}×
      </Text>
      <Slider
        aria-label="Animation speed"
        aria-valuetext={`${speed}×`}
        min={0}
        max={SPEEDS.length - 1}
        step={1}
        value={speedIndex}
        onChange={setSpeedIndex}
        minW="190px"
        width={{ base: '190px', xl: '220px' }}
        marginTop="-12px"
        focusThumbOnChange={false}
      >
        <SliderTrack>
          <SliderFilledTrack />
        </SliderTrack>
        {SPEEDS.map((value, index) => (
          <SliderMark
            key={value}
            value={index}
            marginTop="10px"
            transform="translateX(-50%)"
            fontSize="10px"
            _before={{
              content: '""',
              position: 'absolute',
              left: '50%',
              top: '-8px',
              height: '5px',
              borderLeft: '1px solid',
              borderColor: 'currentColor',
            }}
          >
            {value}
          </SliderMark>
        ))}
        <SliderThumb />
      </Slider>
    </Flex>
  );
}
