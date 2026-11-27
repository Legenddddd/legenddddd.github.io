// Pause autoplaying videos when they scroll out of the viewport so that only
// visible clips keep playing.
document.addEventListener('DOMContentLoaded', function () {
  var videos = document.querySelectorAll('video.video-card');
  if (!('IntersectionObserver' in window)) {
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting) {
        var playing = video.play();
        if (playing && playing.catch) {
          playing.catch(function () {});
        }
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.2 });
  videos.forEach(function (video) { observer.observe(video); });
});
