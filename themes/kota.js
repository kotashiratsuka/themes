t.prefs_.set('cursor-color', 'rgba(62,215,106, 0.8)');
t.prefs_.set('foreground-color', "#ff00a4");
t.prefs_.set('background-color', "#000000");

// Blink Shell / hterm internal API. Use in a new terminal tab.
(function () {
  var scale = 1.20;
  var proto = window.hterm && window.hterm.ScrollPort && window.hterm.ScrollPort.prototype;
  if (!proto || typeof proto.measureCharacterSize !== 'function') return;

  var measure = proto.measureCharacterSize;
  if (measure.kotaOriginal) measure = measure.kotaOriginal;
  function measureWithSpacing() {
    var size = measure.apply(this, arguments);
    if (size && Number.isFinite(size.height) && size.height > 0) {
      size.height = Math.round(size.height * scale * 100) / 100;
    }
    return size;
  }
  measureWithSpacing.kotaOriginal = measure;
  proto.measureCharacterSize = measureWithSpacing;
})();
