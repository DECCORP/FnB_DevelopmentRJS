function TextSearch({ value, onChange, ...props }) {
  return (
    <div className="divSearchH">
      <input
        type="text"
        // id="txtsearch"
        value={value}
        onChange={onChange}
        className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0 rounded-md"
        placeholder={props.placeholder || "Search here..."}
      />
    </div>
  );
}

export default TextSearch;
