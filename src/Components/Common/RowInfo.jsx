function RowInfo({ title, value, bottomLine = false, valueHighlight = false }) {
  return (
    <div className={`grid grid-cols-4 p-2 ${bottomLine ? "border-t-2" : ""}`}>
      <span className="lg:col-span-1 sm:col-span-4 font-semibold">{title}</span>
      <div
        className={`lg:col-span-3 sm:col-span-4 ${
          valueHighlight ? "text-blue-500 font-semibold" : ""
        } text-wrap`}
      >
        {value}
      </div>
    </div>
  );
}

export default RowInfo;
