function RowInfo2({ title, value, valueHighlight }) {
  return (
    <div style={{ display: "flex", marginBottom: "10px" }}>
      <div
        style={{
          flex: "0 0 200px",
          //fontWeight: valueHighlight ? "bold" : "normal",
          letterSpacing: "0.5px",
        }}
        className="col-span-1 font-semibold"
      >
        {title}
      </div>
      <div
        style={{ flex: "1", letterSpacing: "0.5px", textAlign: "left" }}
        className={`col-span-3 ${
          valueHighlight ? "text-blue-500 font-semibold" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}

export default RowInfo2;
