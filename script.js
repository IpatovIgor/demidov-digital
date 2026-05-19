// Контент слайдов для режима доклада перед комиссией УрФУ
const slidesData = [
    {
        title: "Слайд 1: Проект информационного ресурса",
        content: "<h2>Акинфий Демидов: Траектории памяти</h2><ul><li><strong>Направление:</strong> Тема №1 — Эволюция исторической памяти о личности.</li><li><strong>Объект исследования:</strong> Образ Акинфия Никитича Демидова (1678–1745) в общественном сознании XVIII–XXI веков.</li><li><strong>Цель продукта:</strong> Продемонстрировать маятниковый характер исторической памяти и предоставить инструмент деконструкции региональных мифов.</li></ul>"
    },
    {
        title: "Слайд 2: Теоретическая рамка (Сборник «Всё в прошлом», 2021)",
        content: "<h2>Связь с теорией Public History</h2><ul><li><strong>Цифровое пространство (Бернстейн, Заплатина):</strong> Сайт разработан как открытая среда, выводящая архивы Берг-коллегии в публичное поле.</li><li><strong>Процессуальная риторика (Панфилов):</strong> Посредством интерактивного сопоставления документов и фольклора пользователь обучается критическому анализу исторических наслоений.</li></ul>"
    },
    {
        title: "Слайд 3: Соответствие Концепции Минобрнауки РФ",
        content: "<h2>Академические стандарты курса</h2><ul><li>Ресурс посвящен эпохе петровской модернизации и промышленного освоения Урала в XVIII в.</li><li>Полностью исключена новейшая история (период 1991–2022 гг.) согласно регламенту.</li><li>Сайт служит готовым интерактивным решением для преподавания истории студентам неисторических специальностей.</li></ul>"
    },
    {
        title: "Слайд 4: Структура и разделы продукта",
        content: "<h2>Архитектура веб-ресурса</h2><ul><li><strong>Раздел 1. Эволюция образа:</strong> Четыре полноценных блока анализа (Петровский демиург — Сказочный магнат — Классовый враг — Региональный бренд) с цитатами.</li><li><strong>Раздел 2. Лаборатория деконструкции:</strong> Опровержение устных легенд (о затоплении башни и собственной монете) методами археологии и нумизматики.</li><li><strong>Раздел 3. Архив:</strong> Прямые ссылки на фонды РГАДА и теоретическую литературу.</li></ul>"
    },
    {
        title: "Слайд 5: Референсы проекта",
        content: "<h2>Использованные аналоги:</h2><ul><li><strong>Arzamas.academy:</strong> Культура подачи первоисточников и визуальная строгость.</li><li><strong>Квартал-89 (ekb89.ru):</strong> Принцип актуализации локальной уральской истории и уход от сухой столичной центричности нарратива.</li></ul>"
    },
    {
        title: "Слайд 6: Итоги и выводы",
        content: "<h2>Заключение</h2><ul><li>Создан завершенный цифровой образовательный продукт.</li><li>Показано, как на протяжении 300 лет маятник памяти двигался от экономической эффективности к идеологическому осуждению и маркетинговому бренду.</li><li>Проект готов к сдаче. Спасибо за внимание!</li></ul>"
    }
];

// Логика модального окна презентации
let currentSlide = 0;
const modal = document.getElementById('pres-modal');
const presBtn = document.getElementById('pres-mode-btn');
const closeBtn = document.querySelector('.close-modal');
const slideArea = document.getElementById('slide-area');
const slideNum = document.getElementById('slide-num');

function renderSlide() {
    slideArea.innerHTML = slidesData[currentSlide].content;
    slideNum.innerText = `Слайд ${currentSlide + 1}/${slidesData.length}`;
}

presBtn.onclick = function() {
    modal.style.display = "block";
    currentSlide = 0;
    renderSlide();
}

closeBtn.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.getElementById('next-slide').onclick = function() {
    if (currentSlide < slidesData.length - 1) {
        currentSlide++;
        renderSlide();
    }
}

document.getElementById('prev-slide').onclick = function() {
    if (currentSlide > 0) {
        currentSlide--;
        renderSlide();
    }
}