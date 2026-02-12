(function() {
  const tIf = document.getElementById('ModalIframeInner');
  const frW = tIf.contentWindow;
  const frD = tIf.contentDocument;
  
  frW.addEventListener('contextmenu', e => {
    e.stopImmediatePropagation();
  }, true);
  frD.body.oncopy = null;
  frD.body.onpaste = null;
})();
