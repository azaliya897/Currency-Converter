const { useState, useEffect } = React;

// Currency flags mapping
const currencyFlags = {
  'USD': '🇺🇸', 'EUR': '🇪🇺', 'GBP': '🇬🇧', 'KGS': '🇰🇬',
  'RUB': '🇷🇺', 'KZT': '🇰🇿', 'UZS': '🇺🇿', 'TRY': '🇹🇷',
  'CNY': '🇨🇳', 'JPY': '🇯🇵', 'INR': '🇮🇳', 'SGD': '🇸🇬',
  'AED': '🇦🇪', 'SAR': '🇸🇦', 'CHF': '🇨🇭', 'CAD': '🇨🇦',
  'AUD': '🇦🇺', 'NZD': '🇳🇿', 'SEK': '🇸🇪', 'NOK': '🇳🇴',
  'DKK': '🇩🇰', 'PLN': '🇵🇱', 'CZK': '🇨🇿', 'HUF': '🇭🇺',
  'RON': '🇷🇴', 'BGN': '🇧🇬', 'HRK': '🇭🇷', 'THB': '🇹🇭',
  'MYR': '🇲🇾', 'IDR': '🇮🇩', 'PHP': '🇵🇭', 'VND': '🇻🇳',
  'KRW': '🇰🇷', 'BRL': '🇧🇷', 'MXN': '🇲🇽', 'ARS': '🇦🇷',
  'CLP': '🇨🇱', 'ZAR': '🇿🇦', 'EGP': '🇪🇬', 'ILS': '🇮🇱',
  'PKR': '🇵🇰', 'BDT': '🇧🇩'
};

const currencies = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'KGS', name: 'Kyrgyzstani Som' },
  { code: 'RUB', name: 'Russian Ruble' },
  { code: 'KZT', name: 'Kazakhstani Tenge' },
  { code: 'UZS', name: 'Uzbekistani Som' },
  { code: 'TRY', name: 'Turkish Lira' },
  { code: 'CNY', name: 'Chinese Yuan' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'SGD', name: 'Singapore Dollar' },
  { code: 'AED', name: 'UAE Dirham' },
  { code: 'SAR', name: 'Saudi Riyal' },
  { code: 'CHF', name: 'Swiss Franc' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'NZD', name: 'New Zealand Dollar' },
  { code: 'SEK', name: 'Swedish Krona' },
  { code: 'NOK', name: 'Norwegian Krone' },
  { code: 'DKK', name: 'Danish Krone' },
  { code: 'PLN', name: 'Polish Zloty' },
  { code: 'CZK', name: 'Czech Koruna' },
  { code: 'HUF', name: 'Hungarian Forint' },
  { code: 'RON', name: 'Romanian Leu' },
  { code: 'BGN', name: 'Bulgarian Lev' },
  { code: 'HRK', name: 'Croatian Kuna' },
  { code: 'THB', name: 'Thai Baht' },
  { code: 'MYR', name: 'Malaysian Ringgit' },
  { code: 'IDR', name: 'Indonesian Rupiah' },
  { code: 'PHP', name: 'Philippine Peso' },
  { code: 'VND', name: 'Vietnamese Dong' },
  { code: 'KRW', name: 'South Korean Won' },
  { code: 'BRL', name: 'Brazilian Real' },
  { code: 'MXN', name: 'Mexican Peso' },
  { code: 'ARS', name: 'Argentine Peso' },
  { code: 'CLP', name: 'Chilean Peso' },
  { code: 'ZAR', name: 'South African Rand' },
  { code: 'EGP', name: 'Egyptian Pound' },
  { code: 'ILS', name: 'Israeli Shekel' },
  { code: 'PKR', name: 'Pakistani Rupee' },
  { code: 'BDT', name: 'Bangladeshi Taka' }
];

function CurrencyConverter() {
  const [amount, setAmount] = useState('1000.00');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('KGS');
  const [exchangeRate, setExchangeRate] = useState(null);
  const [convertedAmount, setConvertedAmount] = useState('0.00');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);

  useEffect(() => {
    fetchExchangeRate();
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    if (exchangeRate && amount) {
      const result = (parseFloat(amount || 0) * exchangeRate).toFixed(2);
      setConvertedAmount(result);
    }
  }, [amount, exchangeRate]);

  const fetchExchangeRate = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
      );
      const data = await response.json();
      setExchangeRate(data.rates[toCurrency]);
    } catch (error) {
      console.error('Error fetching exchange rate:', error);
      setExchangeRate(1);
    }
    setLoading(false);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(convertedAmount);
  };

  const handleKeypadInput = (value) => {
    if (value === '⌫') {
      setAmount(prev => prev.slice(0, -1) || '0');
    } else if (value === '.') {
      if (!amount.includes('.')) {
        setAmount(prev => prev + '.');
      }
    } else {
      setAmount(prev => {
        if (prev === '0' || prev === '0.00') {
          return value;
        }
        return prev + value;
      });
    }
  };

  const handleAmountChange = (e) => {
    const value = e.target.value.replace(/[^\d.]/g, '');
    if (value.split('.').length <= 2) {
      setAmount(value);
    }
  };

  return (
    <div className={darkMode ? 'dark-theme' : 'light-theme'}>
      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="header-content">
            <h1>Currency Converter</h1>
            <p>Check live rates, set rate alerts, receive<br/>notifications and more.</p>
          </div>
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Main Card */}
        <div className="card">
          {/* From Currency */}
          <label className="section-label">Amount</label>
          <div className="currency-box">
            <div className="flag-icon">
              {currencyFlags[fromCurrency] || '💱'}
            </div>
            <select 
              className="currency-select"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {currencies.map(curr => (
                <option key={curr.code} value={curr.code}>
                  {curr.code}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="amount-input"
              value={amount}
              onChange={handleAmountChange}
              onFocus={() => setShowKeypad(true)}
              placeholder="0.00"
            />
          </div>

          {/* Swap Button */}
          <div className="swap-container">
            <button className="swap-button" onClick={swapCurrencies}>
              ⇅
            </button>
          </div>

          {/* To Currency */}
          <label className="section-label">Converted Amount</label>
          <div className="currency-box">
            <div className="flag-icon">
              {currencyFlags[toCurrency] || '💱'}
            </div>
            <select 
              className="currency-select"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {currencies.map(curr => (
                <option key={curr.code} value={curr.code}>
                  {curr.code}
                </option>
              ))}
            </select>
            <div className="amount-display">
              {loading ? <span className="loading"></span> : convertedAmount}
            </div>
          </div>

          {/* Exchange Rate */}
          <div className="exchange-rate-box">
            <div className="exchange-rate-label">Indicative Exchange Rate</div>
            <div className="exchange-rate-value">
              1 {fromCurrency} = {exchangeRate ? exchangeRate.toFixed(4) : '...'} {toCurrency}
            </div>
          </div>
        </div>

        {/* Keypad */}
        {showKeypad && (
          <div className="keypad">
            <div className="keypad-grid">
              {[
                { key: '1', sub: '' },
                { key: '2', sub: 'ABC' },
                { key: '3', sub: 'DEF' },
                { key: '4', sub: 'GHI' },
                { key: '5', sub: 'JKL' },
                { key: '6', sub: 'MNO' },
                { key: '7', sub: 'PQRS' },
                { key: '8', sub: 'TUV' },
                { key: '9', sub: 'WXYZ' },
                { key: '.', sub: '' },
                { key: '0', sub: '' },
                { key: '⌫', sub: '' }
              ].map(item => (
                <button
                  key={item.key}
                  className="keypad-button"
                  onClick={() => handleKeypadInput(item.key)}
                >
                  {item.key}
                  {item.sub && <span className="keypad-sub">{item.sub}</span>}
                </button>
              ))}
            </div>
            <button 
              className="keypad-done"
              onClick={() => setShowKeypad(false)}
            >
              Done
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="footer">
          <p>💡 Exchange rates updated in real-time</p>
          <p>📊 Data provided by ExchangeRate-API</p>
          <p style={{marginTop: '12px'}}>Supports {currencies.length} currencies worldwide</p>
        </div>
      </div>
    </div>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<CurrencyConverter />);