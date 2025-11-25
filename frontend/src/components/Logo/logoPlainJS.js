/*
export function renderLogo(containerElement) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.justifyContent = 'center';
    wrapper.style.alignItems = 'center';
    wrapper.style.color = '#3E2723';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '24');
    svg.setAttribute('height', '24');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.style.marginBottom = '0.1rem';
    svg.style.marginRight = '0.5rem';

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M4 10h4v10H4zm6-6h4v16h-4zm6 4h4v12h-4z');
    svg.appendChild(path);

    const text = document.createElement('h5');
    text.textContent = 'Feed App';
    text.style.margin = '0';

    wrapper.appendChild(svg);
    wrapper.appendChild(text);

    containerElement.appendChild(wrapper);

    return wrapper;
}
*/
