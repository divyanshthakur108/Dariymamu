 var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = Array.from(el.parentNode.children).filter(function(c) {
            return c.classList.contains('fade-up') || c.classList.contains('scale-in') || c.classList.contains('fade-in');
          });
          var idx = siblings.indexOf(el);
          setTimeout(function() {
            el.classList.add('visible');
          }, idx * 90);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-up, .scale-in, .fade-in').forEach(function(el) {
      observer.observe(el);
    });
  