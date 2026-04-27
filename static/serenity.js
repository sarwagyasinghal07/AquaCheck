document.addEventListener("DOMContentLoaded", function() {
    // 1. Create mouse gradient
    const gradient = document.createElement("div");
    gradient.style.position = "fixed";
    gradient.style.width = "400px";
    gradient.style.height = "400px";
    gradient.style.borderRadius = "50%";
    gradient.style.background = "radial-gradient(circle, rgba(156, 163, 175, 0.1), transparent 70%)";
    gradient.style.pointerEvents = "none";
    gradient.style.transform = "translate(-50%, -50%)";
    gradient.style.transition = "opacity 0.2s ease";
    gradient.style.zIndex = "999";
    gradient.style.filter = "blur(40px)";
    gradient.style.opacity = "0";
    gradient.style.willChange = "transform, opacity";
    gradient.style.left = "0";
    gradient.style.top = "0";
    document.body.appendChild(gradient);

    document.addEventListener("mousemove", (e) => {
        gradient.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        gradient.style.opacity = "1";
    });
    document.addEventListener("mouseleave", () => {
        gradient.style.opacity = "0";
    });

    // 2. Click ripples
    document.addEventListener("click", (e) => {
        const ripple = document.createElement("div");
        ripple.style.position = "fixed";
        ripple.style.left = e.clientX + "px";
        ripple.style.top = e.clientY + "px";
        ripple.style.width = "4px";
        ripple.style.height = "4px";
        ripple.style.borderRadius = "50%";
        ripple.style.background = "rgba(203, 213, 225, 0.8)";
        ripple.style.transform = "translate(-50%, -50%)";
        ripple.style.pointerEvents = "none";
        ripple.style.zIndex = "999";
        ripple.style.transition = "all 1s ease-out";
        document.body.appendChild(ripple);

        requestAnimationFrame(() => {
            ripple.style.transform = "translate(-50%, -50%) scale(10)";
            ripple.style.opacity = "0";
        });

        setTimeout(() => ripple.remove(), 1000);
    });
    
    // 3. Grid Background - creating SVG dynamically
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.style.position = "fixed";
    svg.style.inset = "0";
    svg.style.width = "100%";
    svg.style.height = "100%";
    svg.style.pointerEvents = "none";
    svg.style.zIndex = "-1";
    
    const defs = document.createElementNS(svgNS, "defs");
    const pattern = document.createElementNS(svgNS, "pattern");
    pattern.setAttribute("id", "gridPatternSerenity");
    pattern.setAttribute("width", "60");
    pattern.setAttribute("height", "60");
    pattern.setAttribute("patternUnits", "userSpaceOnUse");
    
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M 60 0 L 0 0 0 60");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "rgba(100, 116, 139, 0.08)");
    path.setAttribute("stroke-width", "0.5");
    
    pattern.appendChild(path);
    defs.appendChild(pattern);
    svg.appendChild(defs);
    
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("width", "100%");
    rect.setAttribute("height", "100%");
    rect.setAttribute("fill", "url(#gridPatternSerenity)");
    svg.appendChild(rect);

    document.body.appendChild(svg);
    
    // 4. Ethereal Shadows Background
    const shadowContainer = document.createElement("div");
    shadowContainer.style.position = "fixed";
    shadowContainer.style.inset = "-100px"; 
    shadowContainer.style.zIndex = "-2"; 
    shadowContainer.style.pointerEvents = "none";
    shadowContainer.style.overflow = "hidden";
    
    const maskDiv = document.createElement("div");
    maskDiv.style.width = "100%";
    maskDiv.style.height = "100%";
    maskDiv.style.backgroundColor = "#0b1220";
    maskDiv.style.webkitMaskImage = "url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')";
    maskDiv.style.webkitMaskSize = "cover";
    maskDiv.style.webkitMaskPosition = "center";
    maskDiv.style.maskImage = "url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')";
    maskDiv.style.maskSize = "cover";
    maskDiv.style.maskPosition = "center";
    maskDiv.style.filter = "blur(4px)";
    shadowContainer.appendChild(maskDiv);
    
    const noiseDiv = document.createElement("div");
    noiseDiv.style.position = "absolute";
    noiseDiv.style.inset = "0";
    noiseDiv.style.backgroundImage = 'url("https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png")';
    noiseDiv.style.backgroundSize = "240px";
    noiseDiv.style.opacity = "0.5";
    shadowContainer.appendChild(noiseDiv);

    document.body.appendChild(shadowContainer);
    
});

function smoothSlide(element, distance, duration) {
    const startX = element.scrollLeft;
    const targetX = startX + distance;
    const startTime = performance.now();

    function scroll(currentTime) {
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // easeInOutCubic curve
        const ease = progress < 0.5 
            ? 4 * progress * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        element.scrollLeft = startX + (distance * ease);

        if (progress < 1) {
            requestAnimationFrame(scroll);
        }
    }
    requestAnimationFrame(scroll);
}

document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
    const track = wrapper.querySelector('.slider-track');
    const btnLeft = wrapper.querySelector('.slider-btn.left');
    const btnRight = wrapper.querySelector('.slider-btn.right');
    if(track && btnLeft && btnRight) {
        btnLeft.addEventListener('click', () => { 
            let gap = parseFloat(window.getComputedStyle(track).gap) || 40;
            let width = track.firstElementChild ? track.firstElementChild.offsetWidth : 250;
            smoothSlide(track, -(width + gap), 450); 
        });
        btnRight.addEventListener('click', () => { 
            let gap = parseFloat(window.getComputedStyle(track).gap) || 40;
            let width = track.firstElementChild ? track.firstElementChild.offsetWidth : 250;
            smoothSlide(track, width + gap, 450); 
        });
    }
});

