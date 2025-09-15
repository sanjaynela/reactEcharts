import React, { useState, useMemo } from "react";
import CaloriesLineChart from "./CaloriesLineChart";
import StepsBarChart from "./StepsBarChart";
import CaloriesWeightComboChart from "./CaloriesWeightComboChart";
import MealPieChart from "./MealPieChart";
import "./Dashboard.css";

const Dashboard = () => {
  const [annotations, setAnnotations] = useState([]);

  // Sample data - in a real app, this would come from an API or state management
  const chartData = useMemo(() => [
    { day: "Mon", calories: 2200, steps: 8000, weight: 72, isCheatMeal: false },
    { day: "Tue", calories: 2100, steps: 9500, weight: 71.8, isCheatMeal: false },
    { day: "Wed", calories: 2500, steps: 12000, weight: 71.5, isCheatMeal: true },
    { day: "Thu", calories: 2000, steps: 7000, weight: 71.2, isCheatMeal: false },
    { day: "Fri", calories: 2300, steps: 11000, weight: 71.0, isCheatMeal: false },
    { day: "Sat", calories: 2400, steps: 9000, weight: 70.8, isCheatMeal: true },
    { day: "Sun", calories: 1900, steps: 13000, weight: 70.5, isCheatMeal: false }
  ], []);

  const mealData = useMemo(() => [
    { value: 1200, name: "Breakfast", itemStyle: { color: "#ff6b6b" } },
    { value: 800, name: "Lunch", itemStyle: { color: "#4ecdc4" } },
    { value: 1000, name: "Dinner", itemStyle: { color: "#45b7d1" } },
    { value: 400, name: "Snacks", itemStyle: { color: "#96ceb4" } }
  ], []);

  const handleChartClick = (params) => {
    if (params.componentType === 'series') {
      const newAnnotation = {
        id: Date.now(),
        day: chartData[params.dataIndex]?.day,
        value: params.value,
        type: 'user_note',
        timestamp: new Date().toLocaleTimeString()
      };
      setAnnotations(prev => [...prev, newAnnotation]);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Fitness Dashboard</h1>
        <p>Interactive charts built with React and ECharts</p>
        {annotations.length > 0 && (
          <div className="annotations-panel">
            <h3>Recent Annotations:</h3>
            <ul>
              {annotations.slice(-3).map(annotation => (
                <li key={annotation.id}>
                  {annotation.day}: {annotation.value} calories at {annotation.timestamp}
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <div className="charts-grid">
        <div className="chart-card">
          <h2>Daily Calories with Target Line</h2>
          <CaloriesLineChart 
            data={chartData} 
            onChartClick={handleChartClick}
          />
          <div className="chart-description">
            <p>Track daily calorie intake with a 2000 calorie target line. Click on data points to add annotations.</p>
          </div>
        </div>

        <div className="chart-card">
          <h2>Daily Step Count</h2>
          <StepsBarChart data={chartData} />
          <div className="chart-description">
            <p>Monitor daily activity with color-coded bars. Green = 10k+ steps, Yellow = 8k-10k, Red = under 8k.</p>
          </div>
        </div>

        <div className="chart-card">
          <h2>Calories vs Weight Trends</h2>
          <CaloriesWeightComboChart data={chartData} />
          <div className="chart-description">
            <p>Compare calorie intake (bars) with weight changes (line) to identify patterns.</p>
          </div>
        </div>

        <div className="chart-card">
          <h2>Meal Calorie Breakdown</h2>
          <MealPieChart data={mealData} />
          <div className="chart-description">
            <p>See how calories are distributed across different meals throughout the day.</p>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>Features Demonstrated</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>📊 Multiple Chart Types</h3>
            <p>Line, bar, pie, and combo charts with different visualizations</p>
          </div>
          <div className="feature">
            <h3>🎯 Target Lines & Thresholds</h3>
            <p>Visual goal indicators and performance benchmarks</p>
          </div>
          <div className="feature">
            <h3>📝 Interactive Annotations</h3>
            <p>Click to add notes and mark special events</p>
          </div>
          <div className="feature">
            <h3>🎨 Smart Color Coding</h3>
            <p>Colors that change based on performance and data values</p>
          </div>
          <div className="feature">
            <h3>📱 Responsive Design</h3>
            <p>Charts adapt to different screen sizes</p>
          </div>
          <div className="feature">
            <h3>⚡ Performance Optimized</h3>
            <p>Memoized options prevent unnecessary re-renders</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
