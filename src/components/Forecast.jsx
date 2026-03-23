import ForecastCard from "./ForecastCard";

function Forecast({ forecastData }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-4">6-Day Forecast</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {forecastData.map((day, index) => (
          <ForecastCard key={index} forecast={day} />
        ))}
      </div>
    </div>
  );
}

export default Forecast;
