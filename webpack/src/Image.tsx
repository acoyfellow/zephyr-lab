import React, { useState } from 'react';
import './index.scss';

const forecasts = [
  { value: 72, label: 'clear momentum', bars: [38, 52, 44, 68, 62, 88, 74] },
  { value: 84, label: 'creative front', bars: [44, 61, 58, 72, 91, 79, 96] },
  { value: 61, label: 'calm interval', bars: [76, 66, 72, 54, 47, 62, 51] },
];

const Forecast = () => {
  const [forecastIndex, setForecastIndex] = useState(0);
  const forecast = forecasts[forecastIndex];

  return (
    <div className="forecast-remote">
      <div className="forecast-value">{forecast.value}<sup>%</sup></div>
      <p>{forecast.label}</p>
      <div className="forecast-chart">
        {forecast.bars.map((height, index) => <span key={`${forecastIndex}-${index}`} style={{ height: `${height}%` }} />)}
      </div>
      <button onClick={() => setForecastIndex((forecastIndex + 1) % forecasts.length)}>Next outlook <span>→</span></button>
    </div>
  );
};

export default Forecast;
