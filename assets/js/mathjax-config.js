/* MathJax settings. Must load before the MathJax script itself. */
window.MathJax = {
  tex: {
    inlineMath: [['$', '$'], ['\\(', '\\)']],
    displayMath: [['$$', '$$'], ['\\[', '\\]']],
    processEscapes: true,
    processEnvironments: true,
    processRefs: true,
    tags: 'ams',
    autoload: { color: [], colorV2: ['color'] },
    packages: {'[+]': ['noerrors']}
  },
  options: {
    ignoreHtmlClass: 'tex2jax_ignore',
    processHtmlClass: 'tex2jax_process',
    skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
    renderActions: {
      findScript: [10, function (doc) {
        for (const node of document.querySelectorAll('script[type^="math/tex"]')) {
          const display = !!node.type.match(/; *mode=display/);
          const math = new doc.options.MathItem(node.textContent, doc.inputJax[0], display);
          const text = document.createTextNode('');
          node.parentNode.replaceChild(text, node);
          math.start = {node: text, delim: '', n: 0};
          math.end = {node: text, delim: '', n: 0};
          doc.math.push(math);
        }
      }, '']
    }
  },
  chtml: { scale: 1, minScale: 0.5, matchFontHeight: true, mtextInheritFont: true },
  loader: { load: ['[tex]/noerrors'] },
  startup: {
    ready: function () {
      MathJax.startup.defaultReady();
      // The SVG renderer is not part of the local copy, so its menu entry is switched off.
      var svg = MathJax.startup.document.menu.menu.findID('Settings', 'Renderer', 'SVG');
      if (svg) svg.disable();
    }
  }
};
