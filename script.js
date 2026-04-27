function rotateCube(face) {
    const cube = document.getElementById('cube');
    
    // Z-расстояние должно быть равно половине ширины экрана (50vw)
    // чтобы передняя грань точно вписывалась в экран.
    
    if (face === 'front') {
        cube.style.transform = 'translateZ(-50vw) rotateY(0deg)';
    } else if (face === 'left') {
        cube.style.transform = 'translateZ(-50vw) rotateY(90deg)';
        typeWriter(document.querySelector('.left .data-stream'));
    } else if (face === 'right') {
        cube.style.transform = 'translateZ(-50vw) rotateY(-90deg)';
        typeWriter(document.querySelector('.right .data-stream'));
    } else if (face === 'top') {
        // Поворот по оси X вверх
        cube.style.transform = 'translateZ(-50vw) rotateX(-90deg)';
        typeWriter(document.querySelector('.top .data-stream'));
    }
}

function typeWriter(container) {
    if (container.dataset.animating === 'true') return;
    container.dataset.animating = 'true';

    const paragraphs = container.querySelectorAll('p:not(.blink)');
    
    paragraphs.forEach((p, pIndex) => {
        // Сохраняем оригинальный HTML и очищаем его от лишних переносов и пробелов
        if (!p.dataset.originalHtml) {
            p.dataset.originalHtml = p.innerHTML.replace(/\s+/g, ' ').trim();
        }
        
        const fullHtml = p.dataset.originalHtml;
        p.innerHTML = '';
        p.style.visibility = 'visible';
        
        let i = 0;
        let currentHtml = '';
        const speed = 5; // Ускорил для комфорта
        
        setTimeout(() => {
            function type() {
                if (i < fullHtml.length) {
                    // Если встречаем тег, копируем его целиком
                    if (fullHtml[i] === '<') {
                        let tag = '';
                        while (i < fullHtml.length && fullHtml[i] !== '>') {
                            tag += fullHtml[i];
                            i++;
                        }
                        tag += '>';
                        i++;
                        currentHtml += tag;
                        p.innerHTML = currentHtml;
                        type(); // Сразу продолжаем после тега
                    } else {
                        currentHtml += fullHtml[i];
                        p.innerHTML = currentHtml;
                        i++;
                        setTimeout(type, speed);
                    }
                } else if (pIndex === paragraphs.length - 1) {
                    container.dataset.animating = 'false';
                }
            }
            type();
        }, pIndex * 150);
    });
}

// Эффект небольшого параллакса на главном экране при движении мыши (для "живости")
document.addEventListener('mousemove', (e) => {
    // Применяем эффект только если мы смотрим на главную страницу (front)
    const cube = document.getElementById('cube');
    if (cube.style.transform === '' || cube.style.transform.includes('rotateY(0deg)')) {
        const x = (e.clientX / window.innerWidth - 0.5) * 10; // Максимум +-5 градусов
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        
        // Немного вращаем сам контейнер сцены
        const scene = document.querySelector('.scene');
        scene.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`;
    } else {
        // Сброс, когда смотрим на боковые панели
        const scene = document.querySelector('.scene');
        scene.style.transform = `rotateX(0deg) rotateY(0deg)`;
    }
});
