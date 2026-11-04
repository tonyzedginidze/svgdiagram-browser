const extension = globalThis.browser || globalThis.chrome;

extension.runtime.onInstalled.addListener(() => {
  extension.contextMenus.create({ id: 'diagram-from-selection', title: 'Create diagram from selected text', contexts: ['selection'] });
});

extension.action.onClicked.addListener(() => extension.tabs.create({ url: extension.runtime.getURL('index.html') }));
extension.contextMenus.onClicked.addListener(info => {
  if (info.menuItemId !== 'diagram-from-selection') return;
  const url = new URL(extension.runtime.getURL('index.html'));
  url.hash = new URLSearchParams({ prompt: info.selectionText || '' }).toString();
  return extension.tabs.create({ url: url.href });
});
