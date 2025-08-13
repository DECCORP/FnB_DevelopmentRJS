function InputFile({
  id,
  name,
  required = false,
  type = "text",
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled = false,
  readOnly = false,
  highlight = false,
  multiple = false,
}) {
  return (
    <input
      className={`input1 focus:border-[#8ad3fb] focus:border-[2px] ${
        type === "number" ? "text-right" : ""
      }${
        type === "file" ? "hidden" : ""
      }      
      ${
        highlight ? "text-red-600 bg-yellow-400 font-semibold text-sm" : ""
      } ${readOnly ? "cursor-not-allowed" : ""}`}
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
      multiple={multiple}
    />
  );
}
export default InputFile;
