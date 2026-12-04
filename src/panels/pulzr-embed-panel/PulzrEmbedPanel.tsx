import type { PanelPlugin } from '@perses-dev/plugin-system';

import type { PulzrEmbedPanelOptions, PulzrEmbedPanelProps } from './pulzr-embed-panel-types';
import { PulzrEmbedPanelComponent } from './PulzrEmbedPanelComponent';
import { PulzrEmbedPanelSettingsEditor } from './PulzrEmbedPanelSettingsEditor';

export const PulzrEmbedPanel: PanelPlugin<PulzrEmbedPanelOptions, PulzrEmbedPanelProps> = {
  PanelComponent: PulzrEmbedPanelComponent,
  panelOptionsEditorComponents: [{ label: 'Settings', content: PulzrEmbedPanelSettingsEditor }],
  hideQueryEditor: true,
  createInitialOptions: () => ({ url: '' }),
};
