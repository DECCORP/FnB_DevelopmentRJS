import moment from 'moment';
import CurrencyInput from 'react-currency-input-field';
//import AccessData from '../../AccessData/AccessData';

function Input({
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
  className = "",
  toFixed=2,
  //vn,
}) {
  return (
    <>
      {type === "number" ?
        <CurrencyInput
          id={id}
          className={`appearance-none border-0 w-full py-1 px-1 rounded-md outline-0 focus:border-[#8ad3fb] focus:border-[2px] outline-none ${type === "number" ? "text-right" : ""
            } ${highlight ? "text-red-600 bg-yellow-200 font-bold text-sm" : ""
            } ${readOnly ? "cursor-not-allowed bg-gray-100 text-gray-500" : ""} ${className}`}
          name={name}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onValueChange={(value, name, values) => {
            onChange({ target: { name: name, value: value, values: values } });
          }}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          multiple={multiple}
          decimalsLimit={toFixed}
        // groupSeparator={!vn || vn === "vn" ?'.':','}
        // decimalSeparator={!vn || vn === "vn" ?',':'.'}
        // disableGroupSeparators={!vn || vn === "vn" ?true:false}
        />
        :
        type.toLowerCase() === "date" || type.toLowerCase() === "datetime" ?
        <input
          id={id}
          className={`appearance-none border-0 rounded-md w-full py-1 px-1 outline-0 focus:border-[#8ad3fb] focus:border-[2px] outline-none 
            ${type === "number" ? "text-right" : ""
            } ${highlight ? "text-red-600 bg-yellow-200 font-bold text-sm" : ""
            } ${readOnly ? "cursor-not-allowed bg-gray-100 text-gray-600" : ""} ${className}`}
          name={name}
          type={type}
          placeholder={placeholder}
          value={type==="date"?moment(value).format("YYYY-MM-DD"):value}
          defaultValue={defaultValue}
          onChange={(e) => {
            if (e.target.value.includes("'")) {
              return null;
            } else {
              onChange(e);
            }
          }}
          onKeyDown={(e) => e.preventDefault()}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          multiple={multiple}
        />
        :
        <input
          id={id}
          className={`appearance-none border-0 rounded-md w-full py-1 px-1 outline-0 focus:border-[#8ad3fb] focus:border-[2px] outline-none 
            ${type === "number" ? "text-right" : ""
            } ${highlight ? "text-red-600 bg-yellow-200 font-bold text-sm" : ""
            } ${readOnly ? "cursor-not-allowed bg-gray-100 text-gray-600" : ""} ${className}`}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            if (e.target.value.includes("'")) {
              return null;
            } else {
              onChange(e);
            }
          }}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          multiple={multiple}
        />
      }
    </>
  );
}

export default Input;
