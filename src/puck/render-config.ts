import type { Config } from '@puckeditor/core';
import { blocks } from './blocks';
import type { BlockProps, PageRootProps } from './types';

export type PageConfig = Config<{
  components: BlockProps;
  root: PageRootProps;
}>;

const components = Object.fromEntries(
  Object.entries(blocks).map(([name, render]) => [name, { render }])
) as unknown as PageConfig['components'];

/**
 * Config for the public site. It has no editor fields, so none of the
 * editor's code can end up in the pages visitors download.
 */
export const renderConfig: PageConfig = {
  components: {
    ...components,
    // Puck needs the field type to turn saved rich text into elements.
    RichText: {
      ...components.RichText,
      fields: { content: { type: 'richtext' } },
    } as unknown as PageConfig['components']['RichText'],
  },
};
