import { FormControlLabel, Switch, TextField } from '@mui/material';
import { OptionsEditorColumn, OptionsEditorGrid, OptionsEditorGroup } from '@perses-dev/components';
import type { OptionsEditorProps } from '@perses-dev/plugin-system';
import type { ReactElement } from 'react';

import { embeddable, ratioOf } from './embed';
import type { PulzrEmbedPanelOptions } from './pulzr-embed-panel-types';

export function PulzrEmbedPanelSettingsEditor({
  value,
  onChange,
}: OptionsEditorProps<PulzrEmbedPanelOptions>): ReactElement {
  const badUrl = value.url !== '' && !embeddable(value.url);
  const badRatio = value.aspectRatio !== undefined && !ratioOf(value.aspectRatio);
  return (
    <OptionsEditorGrid>
      <OptionsEditorColumn>
        <OptionsEditorGroup title="Page">
          <TextField
            size="small"
            label="URL"
            placeholder="https://example.com/embed"
            required
            error={badUrl}
            helperText={
              badUrl ? 'Only https pages can be embedded.' : 'The site must allow this dashboard to frame it.'
            }
            value={value.url}
            onChange={(e) => onChange({ ...value, url: e.target.value.trim() })}
          />
          <TextField
            size="small"
            label="Aspect ratio"
            placeholder="16 / 9"
            error={badRatio}
            helperText="Empty: the page fills the card."
            value={value.aspectRatio ?? ''}
            onChange={(e) => onChange({ ...value, aspectRatio: e.target.value.trim() || undefined })}
          />
          <FormControlLabel
            control={
              <Switch
                checked={value.allowFullscreen !== false}
                onChange={(e) => onChange({ ...value, allowFullscreen: e.target.checked ? undefined : false })}
              />
            }
            label="Allow full screen"
          />
          <FormControlLabel
            control={
              <Switch
                checked={value.theme !== false}
                onChange={(e) => onChange({ ...value, theme: e.target.checked ? undefined : false })}
              />
            }
            label="Match light or dark mode"
          />
        </OptionsEditorGroup>
      </OptionsEditorColumn>
    </OptionsEditorGrid>
  );
}
