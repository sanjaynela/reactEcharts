# React Charts Dashboard

A comprehensive dashboard showcasing interactive charts built with React and ECharts, based on the Medium article "Stop Making Boring Dashboards: How I Built Interactive Charts in React with ECharts".

## Features

### 📊 Chart Types
- **Line Chart**: Daily calories with target line overlay and area fill
- **Bar Chart**: Daily step count with color-coded performance indicators
- **Combo Chart**: Calories vs weight trends with dual y-axes
- **Pie Chart**: Meal calorie breakdown with donut style

### 🎯 Interactive Features
- **Target Lines**: Visual goal indicators (2000 calories, 10k steps, 70kg weight)
- **Annotations**: Click on data points to add custom notes
- **Cheat Meal Markers**: Automatic highlighting of high-calorie days
- **Smart Color Coding**: Dynamic colors based on performance thresholds

### 🎨 Design Features
- **Responsive Design**: Adapts to different screen sizes
- **Modern UI**: Gradient backgrounds and smooth animations
- **Performance Optimized**: Memoized chart options to prevent unnecessary re-renders
- **Accessibility**: Proper tooltips and keyboard navigation

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js          # Main dashboard component
│   ├── Dashboard.css         # Dashboard styles
│   ├── CaloriesLineChart.js  # Line chart with annotations
│   ├── StepsBarChart.js      # Bar chart with color coding
│   ├── CaloriesWeightComboChart.js # Combo chart
│   └── MealPieChart.js       # Pie chart component
├── App.js                    # Root component
├── App.css                   # Global styles
├── index.js                  # Entry point
└── index.css                 # Base styles
```

## Key Implementation Details

### Performance Optimization
- Used `useMemo` to prevent chart re-renders on every state change
- Separated chart components for better isolation
- Optimized ECharts options structure

### Interactive Annotations
- Click handlers on chart data points
- Real-time annotation display
- Persistent annotation state

### Responsive Design
- CSS Grid for flexible layout
- Mobile-first approach
- Adaptive chart sizing

## Chart Customizations

### Line Chart
- Smooth curves with area fill
- Target line overlay (2000 calories)
- Cheat meal markers
- Interactive click-to-annotate

### Bar Chart
- Color-coded performance (Green: 10k+, Yellow: 8k-10k, Red: <8k)
- Step goal indicator line
- Formatted tooltips with thousands separators

### Combo Chart
- Dual y-axes for different metrics
- Bar chart for calories, line for weight
- Multiple target lines
- Coordinated tooltips

### Pie Chart
- Donut style with custom colors
- Legend positioning
- Percentage labels
- Hover effects

## Dependencies

- **React 18**: Modern React with hooks
- **ECharts 5.4.3**: Powerful charting library
- **echarts-for-react 3.0.2**: React wrapper for ECharts
- **Create React App**: Development environment

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

### Adding New Chart Types
1. Create a new component in `src/components/`
2. Use `useMemo` for performance
3. Follow the existing pattern for options structure
4. Add to the Dashboard component

### Modifying Data
- Update the `chartData` array in `Dashboard.js`
- Modify the `mealData` array for pie chart
- Add new properties as needed

### Styling
- Modify `Dashboard.css` for layout changes
- Update individual chart options for visual changes
- Use CSS custom properties for theming

## Performance Tips

1. **Memoize Chart Options**: Always wrap ECharts options in `useMemo`
2. **Separate Components**: Keep charts in individual components
3. **Avoid Inline Objects**: Don't create new objects in render
4. **Use React.memo**: For components that don't change often

## Common Issues

### Chart Not Updating
- Ensure options are memoized with `useMemo`
- Check that data dependencies are correct
- Verify component isn't re-mounting

### Performance Issues
- Check for unnecessary re-renders
- Use React DevTools Profiler
- Optimize data transformations

### Responsive Issues
- Use percentage-based widths
- Test on different screen sizes
- Consider mobile-specific options

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this code in your own projects!

## Related Articles

- [Stop Making Boring Dashboards: How I Built Interactive Charts in React with ECharts](https://medium.com/@sanjaynelagadde1992/stop-making-boring-dashboards-how-i-built-interactive-charts-in-react-with-echarts-4a9568f4ba3c)
- [Practical Data Visualization with SwiftUI Charts: Patterns and Pitfalls](https://medium.com/@sanjaynelagadde1992/practical-data-visualization-with-swiftui-charts-patterns-and-pitfalls-1234567890)

## Author

Sanjay Nelagadde
- Medium: [@sanjaynelagadde1992](https://medium.com/@sanjaynelagadde1992)
- GitHub: [sanjaynela](https://github.com/sanjaynela)
