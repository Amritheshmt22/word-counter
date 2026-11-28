(function () {
  'use strict';

  var WORDS_PER_MINUTE = 200;

  var textInput = document.getElementById('textInput');
  var wordsEl = document.getElementById('words');
  var charsEl = document.getElementById('chars');
  var charsNoSpacesEl = document.getElementById('charsNoSpaces');
  var sentencesEl = document.getElementById('sentences');
  var paragraphsEl = document.getElementById('paragraphs');
  var readingTimeEl = document.getElementById('readingTime');
  var clearBtn = document.getElementById('clearBtn');

  function countWords(text) {
    var parts = text.trim().split(/\s+/).filter(function (w) { return w.length > 0; });
    return text.trim() === '' ? 0 : parts.length;
  }

  function countSentences(text) {
    var parts = text.split(/[.!?]+/).map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0; });
    return parts.length;
  }

  function countParagraphs(text) {
    var parts = text.split(/\n\s*\n/).map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0; });
    return parts.length;
  }

  function formatReadingTime(words) {
    var seconds = Math.ceil(words / WORDS_PER_MINUTE * 60);
    if (seconds < 60) { return seconds + ' sec'; }
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    return m + ' min ' + s + ' sec';
  }

  function update() {
    var text = textInput.value;
    var words = countWords(text);
    wordsEl.textContent = words;
    charsEl.textContent = text.length;
    charsNoSpacesEl.textContent = text.replace(/\s/g, '').length;
    sentencesEl.textContent = countSentences(text);
    paragraphsEl.textContent = countParagraphs(text);
    readingTimeEl.textContent = formatReadingTime(words);
  }

  textInput.addEventListener('input', update);

  clearBtn.addEventListener('click', function () {
    textInput.value = '';
    update();
    textInput.focus();
  });

  update();
})();
