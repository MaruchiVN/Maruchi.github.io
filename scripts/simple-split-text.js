// Animate the existing title locally, without an external animation dependency.
document.addEventListener('DOMContentLoaded', () => {
    const title = document.getElementById('animated-title');
    if (!title || !Element.prototype.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const text = title.textContent;
    title.setAttribute('aria-label', text);
    const wrapper = document.createElement('span');
    wrapper.className = 'split-text-wrapper';
    wrapper.setAttribute('aria-hidden', 'true');
    Array.from(text).forEach((char, index) => {
        const span = document.createElement('span');
        span.className = 'split-char';
        span.textContent = char === ' ' ? '\u00a0' : char;
        wrapper.append(span);
        const animation = span.animate([
            { opacity: 0, transform: 'translateY(30px) rotateX(-60deg) scale(.7)' },
            { opacity: 1, transform: 'translateY(0) rotateX(0) scale(1)' }
        ], { duration: 650, delay: 150 + index * 60, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
        animation.onfinish = () => { span.style.willChange = 'auto'; };
    });
    title.replaceChildren(wrapper);
});
