/* Copy buttons: <button data-copy="text">. Uses the Clipboard API where it is
   available (secure contexts), falls back to execCommand('copy'), and as a last
   resort selects the text so the visitor can copy it themselves. */
(function () {
  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length); // iOS Safari
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function selectText(el) {
    if (!el || !window.getSelection) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  var buttons = document.querySelectorAll('button[data-copy]');
  Array.prototype.forEach.call(buttons, function (button) {
    var label = button.textContent;
    var row = button.parentNode;
    var status = row.querySelector('[data-copy-status]');
    var target = document.getElementById(button.getAttribute('aria-describedby'));
    var timer;

    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      copy(text).then(function (ok) {
        clearTimeout(timer);
        if (ok) {
          button.textContent = 'Copied';
          if (status) status.textContent = 'Email address copied';
        } else {
          selectText(target);
          button.textContent = 'Selected';
          if (status) status.textContent = 'Address selected. Copy it with your keyboard.';
        }
        timer = setTimeout(function () {
          button.textContent = label;
          if (status) status.textContent = '';
        }, 2000);
      });
    });
  });
})();
