chrome.action.onClicked.addListener(async (tab) => {
  if (!tab || !tab.url) return;

  const match = tab.url.match(/BV[0-9A-Za-z]{10}/);
  if (match) {
    const bv = match[0];

    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (bv) => navigator.clipboard.writeText(bv),
        args: [bv]
      });

      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icon.png',
        title: '复制成功',
        message: `BV号 ${bv} 已复制到剪贴板`
      });
    } catch (err) {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icon.png',
        title: '复制失败',
        message: '写入剪贴板失败'
      });
    }
  } else {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icon.png',
      title: '未找到BV号',
      message: '当前页面不包含BV号'
    });
  }
});
