function ComplexityGrid({ best, average, worst, space }) {
  const items = [
    { label: 'Best Case', value: best },
    { label: 'Average Case', value: average },
    { label: 'Worst Case', value: worst },
    { label: 'Space Complexity', value: space },
  ];

  return (
    <div className="complexity-grid">
      {items.map((item) => (
        <div key={item.label} className="complexity-cell">
          <div className="complexity-label">{item.label}</div>
          <div className="complexity-value">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

export default ComplexityGrid;
