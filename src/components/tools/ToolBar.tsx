import { Flex } from '@chakra-ui/react';
import { Add, Script, Settings, UploadInfo } from '@peach/components';

import AnimationSpeed from './AnimationSpeed';

export default function ToolBar() {
  return (
    <Flex alignItems="center" width="100%" paddingX="5px" gap="5px">
      <Settings />
      <Add />
      <Script />
      <UploadInfo />
      <AnimationSpeed />
    </Flex>
  );
}
