<img src="IMG_6014.jpeg" width="300">
<img src="IMG_6015.jpeg" width="300">
<img src="IMG_6021.jpeg" width="300">

Современный конвертер валют с актуальными курсами обмена в реальном времени. Поддержка 42+ валют мира, темная/светлая тема и удобная цифровая клавиатура.
🌐 Live Demo
🔗 https://azaliya897.github.io/Currency-Converter/
✨ Особенности

💱 Конвертация валют - Быстрая конвертация между любыми валютами
🌍 42+ валют - Поддержка валют со всего мира
🔄 Swap функция - Мгновенный обмен валют местами
📊 Актуальные курсы - Обновление в реальном времени через API
🌓 Две темы - Темная и светлая тема оформления
⌨️ Цифровая клавиатура - Удобный ввод на мобильных устройствах
🇺🇳 Флаги стран - Визуальное представление валют
📱 Адаптивный дизайн - Работает на всех устройствах
⚡ Мгновенный расчет - Автоматический перерасчет при изменении

🚀 Технологии

React 18 - Компонентная архитектура с Hooks
CSS3 - Современные стили, градиенты и анимации
HTML5 - Семантическая разметка
ExchangeRate-API - API для получения курсов валют
GitHub Pages - Бесплатный хостинг

📋 Поддерживаемые валюты
🇺🇸 USD - US Dollar              🇪🇺 EUR - Euro
🇬🇧 GBP - British Pound          🇰🇬 KGS - Kyrgyzstani Som
🇷🇺 RUB - Russian Ruble           🇰🇿 KZT - Kazakhstani Tenge
🇺🇿 UZS - Uzbekistani Som         🇹🇷 TRY - Turkish Lira
🇨🇳 CNY - Chinese Yuan            🇯🇵 JPY - Japanese Yen
🇮🇳 INR - Indian Rupee            🇸🇬 SGD - Singapore Dollar
🇦🇪 AED - UAE Dirham              🇸🇦 SAR - Saudi Riyal
🇨🇭 CHF - Swiss Franc             🇨🇦 CAD - Canadian Dollar
🇦🇺 AUD - Australian Dollar       🇳🇿 NZD - New Zealand Dollar
🇸🇪 SEK - Swedish Krona           🇳🇴 NOK - Norwegian Krone
🇩🇰 DKK - Danish Krone            🇵🇱 PLN - Polish Zloty
🇨🇿 CZK - Czech Koruna            🇭🇺 HUF - Hungarian Forint
🇷🇴 RON - Romanian Leu            🇧🇬 BGN - Bulgarian Lev
🇭🇷 HRK - Croatian Kuna           🇹🇭 THB - Thai Baht
🇲🇾 MYR - Malaysian Ringgit       🇮🇩 IDR - Indonesian Rupiah
🇵🇭 PHP - Philippine Peso         🇻🇳 VND - Vietnamese Dong
🇰🇷 KRW - South Korean Won        🇧🇷 BRL - Brazilian Real
🇲🇽 MXN - Mexican Peso            🇦🇷 ARS - Argentine Peso
🇨🇱 CLP - Chilean Peso            🇿🇦 ZAR - South African Rand
🇪🇬 EGP - Egyptian Pound          🇮🇱 ILS - Israeli Shekel
🇵🇰 PKR - Pakistani Rupee         🇧🇩 BDT - Bangladeshi Taka
🛠️ Установка и запуск
Локальная установка
bash# Клонирование репозитория
git clone https://github.com/azaliya897/Currency-Converter.git

# Переход в директорию проекта
cd Currency-Converter

# Открытие index.html в браузере
# Просто откройте файл index.html двойным кликом
# или используйте Live Server в VS Code
Требования

Современный веб-браузер (Chrome, Firefox, Safari, Edge)
Подключение к интернету (для API и CDN)

📱 Использование

Выберите исходную валюту в верхнем блоке
Введите сумму для конвертации
Выберите целевую валюту в нижнем блоке
Результат отобразится автоматически
Используйте кнопку ⇅ для быстрого обмена валют
Переключайте темы кнопкой 🌙/☀️
Используйте цифровую клавиатуру для удобного ввода

🎨 Интерфейс

☀️ Светлая тема - Белый фон с современным минималистичным дизайном
🌙 Темная тема - Градиентный темный фон (#1A1A2E → #16213E) с яркими акцентами
📱 Мобильная версия - Полностью адаптивный дизайн для всех устройств
🎨 Цветовая палитра - Градиенты #667EEA (синий) → #764BA2 (фиолетовый)

📊 API Интеграция
Приложение использует ExchangeRate-API для получения актуальных курсов валют:
javascript// Получение курсов валют
const fetchExchangeRate = async () => {
  const response = await fetch(
    `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
  );
  const data = await response.json();
  return data.rates[toCurrency];
};
Особенности API:

✅ Бесплатный доступ
✅ Актуальные курсы в реальном времени
✅ Поддержка 160+ валют
✅ JSON формат ответа
✅ Без необходимости регистрации

📂 Структура проекта
Currency-Converter/
├── index.html          # Главная HTML страница
├── style.css           # Стили приложения
├── app.js              # React компонент и логика
└── README.md           # Документация проекта
🎯 Основные функции
1. Конвертация валют
javascriptuseEffect(() => {
  if (exchangeRate && amount) {
    const result = (parseFloat(amount || 0) * exchangeRate).toFixed(2);
    setConvertedAmount(result);
  }
}, [amount, exchangeRate]);
2. Обмен валют местами
javascriptconst swapCurrencies = () => {
  setFromCurrency(toCurrency);
  setToCurrency(fromCurrency);
  setAmount(convertedAmount);
};
3. Цифровая клавиатура
javascriptconst handleKeypadInput = (value) => {
  if (value === '⌫') {
    setAmount(prev => prev.slice(0, -1) || '0');
  } else if (value === '.') {
    if (!amount.includes('.')) {
      setAmount(prev => prev + '.');
    }
  } else {
    setAmount(prev => (prev === '0' ? value : prev + value));
  }
};
🌟 Особенности реализации

React Hooks - useState и useEffect для управления состоянием
Асинхронные запросы - fetch API для получения данных
Условный рендеринг - показ/скрытие клавиатуры
Обработка ошибок - try-catch для API запросов
Валидация ввода - разрешены только цифры и точка
Адаптивная верстка - CSS Grid и Flexbox
Плавные анимации - CSS transitions и transforms
Темная тема - динамическое переключение классов

🔧 Будущие улучшения

 История конвертаций
 Избранные валюты
 Офлайн режим
 Графики курсов валют
 Калькулятор комиссий
 Уведомления о изменении курсов
 Экспорт результатов

👨‍💻 Автор
Azaliya

GitHub: @azaliya897
Проект: Currency Converter

