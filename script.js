const eyes = document.querySelectorAll('.eyes');

document.addEventListener('mousemove', (e) => {
  eyes.forEach(eye => {
    const rect = eye.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;

    // Calculate the mouse position relative to the center of the eye
    const deltaX = e.clientX - eyeCenterX;
    const deltaY = e.clientY - eyeCenterY;

    // Calculate the angle and distance
    const angle = Math.atan2(deltaY, deltaX);
    const maxDistance = 20; // max pixels pupil can move from center

    // Calculate the distance (limited to maxDistance)
    const distance = Math.min(maxDistance, Math.hypot(deltaX, deltaY));

    // Calculate the pupil's new position
    const pupilX = Math.cos(angle) * distance;
    const pupilY = Math.sin(angle) * distance;

    // Select the pupil (the ::before element) and move it with CSS transform
    const pupil = eye.querySelector('::before');

    // ::before is a pseudo-element, we can’t select it directly in JS.
    // Instead, apply transform on the eye element’s style using CSS variables

    // Set CSS variables on eye element to control pupil position
    eye.style.setProperty('--pupil-x', `${pupilX}px`);
    eye.style.setProperty('--pupil-y', `${pupilY}px`);
  });
});
