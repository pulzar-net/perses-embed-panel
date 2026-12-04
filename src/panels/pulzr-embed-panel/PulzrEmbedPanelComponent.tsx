import { Box, Typography, useTheme } from '@mui/material';
import type { ReactElement } from 'react';

import { frameSrc, ratioOf } from './embed';
import type { PulzrEmbedPanelProps } from './pulzr-embed-panel-types';

// No forms, no top navigation: the page plays in its card and opens anything else in a new tab.
const SANDBOX = 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation';

export function PulzrEmbedPanelComponent({ spec, definition }: PulzrEmbedPanelProps): ReactElement {
  const { palette } = useTheme();
  const src = frameSrc(spec.url, spec.theme === false ? undefined : palette.mode);
  const ratio = ratioOf(spec.aspectRatio);
  const fullscreen = spec.allowFullscreen !== false;

  if (!src) {
    return (
      <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', p: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Only https pages can be embedded.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'inherit',
        // The frame's ratio fits the card's height as well as its width.
        containerType: ratio ? 'size' : undefined,
      }}
    >
      <Box
        component="iframe"
        src={src}
        title={definition?.spec.display?.name ?? 'Embedded page'}
        sandbox={SANDBOX}
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
        allow={fullscreen ? 'fullscreen; autoplay; picture-in-picture' : undefined}
        allowFullScreen={fullscreen}
        sx={{
          display: 'block',
          border: 0,
          borderRadius: 'inherit',
          bgcolor: 'transparent',
          // A page that declares no color scheme stays transparent on a dark dashboard.
          colorScheme: 'normal',
          ...(ratio
            ? { aspectRatio: String(ratio), width: `min(100cqw, ${100 * ratio}cqh)`, height: 'auto' }
            : { width: '100%', height: '100%' }),
        }}
      />
    </Box>
  );
}
