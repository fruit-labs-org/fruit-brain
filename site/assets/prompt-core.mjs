// The prompts people copy. Used by the build (default text without JavaScript) and by the browser.
export const SITE = 'https://brain.fruitlabs.online';
export const REPO = 'fruit-labs-org/fruit-brain';

export function installPrompt({ level = 'tree', where = 'computer', skills = 'no' } = {}) {
  if (where === 'cloud') {
    return [
      'Add Fruit Brain to this repository.',
      `Read ${SITE}/raw/cloud.md and follow it exactly.`,
      'Show me the change and wait for my OK before writing anything.',
    ].join('\n');
  }
  return [
    'Set up Fruit Brain on this computer.',
    `Read ${SITE}/raw/install.md and follow it exactly.`,
    `Level: ${level}. Fruit Skills: ${skills}.`,
    'Show me every file you will create or change and wait for my OK before writing anything.',
  ].join('\n');
}

export const updatePrompt = () => [
  'Update Fruit Brain on this computer.',
  `Read ${SITE}/raw/update.md and follow it exactly.`,
  'Show me what will change and wait for my OK.',
].join('\n');

export const uninstallPrompt = () => [
  'Remove Fruit Brain from this computer.',
  `Read ${SITE}/raw/uninstall.md and follow it exactly.`,
  'Show me what you will restore and remove, and wait for my OK.',
].join('\n');
