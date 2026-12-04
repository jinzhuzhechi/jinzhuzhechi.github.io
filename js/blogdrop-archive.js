'use strict';

/**
 * 归档页：在「按时间」和「按分类」两个视图之间切换。
 * 放在站点自定义 JS 里，只在存在 .bd-archive 的页面执行。
 */
(function () {
  var root = document.querySelector('.bd-archive')
  if (!root) return

  var tabs = Array.prototype.slice.call(root.querySelectorAll('.bd-archive-tab'))
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-view-panel]'))
  if (!tabs.length || !panels.length) return

  function activate(view, updateUrl) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-view') === view
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', active ? 'true' : 'false')
    })

    panels.forEach(function (panel) {
      var active = panel.getAttribute('data-view-panel') === view
      panel.classList.toggle('is-active', active)
      if (active) {
        panel.removeAttribute('hidden')
      } else {
        panel.setAttribute('hidden', '')
      }
    })

    if (updateUrl) {
      try {
        var url = view === 'time' ? location.pathname + location.search + '#time' : location.pathname + location.search
        history.replaceState(null, '', url)
      } catch (e) {
        // file:// 等环境不支持 replaceState 时忽略
      }
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activate(tab.getAttribute('data-view'), true)
    })
  })

  // 默认展示「类分」；/archives/#time 直接打开「时序」，#category 仍兼容为类分
  if (location.hash === '#time') {
    activate('time', false)
  } else if (location.hash === '#category') {
    activate('category', false)
  }

  // 已经停留在归档页时，手动改 hash / 前进后退也能切换视图
  window.addEventListener('hashchange', function () {
    activate(location.hash === '#time' ? 'time' : 'category', false)
  })
})()
