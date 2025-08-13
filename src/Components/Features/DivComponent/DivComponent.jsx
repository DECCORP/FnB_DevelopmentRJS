import React from "react";
import { Select } from "antd"; // Import Select từ thư viện antd

const DivInput = ({
  label,
  type = "text",
  value,
  onChange,
  style,
  disabled = false,
  className,
  checkRequire = null,
}) => {
  let classNames = "input1 focus:border-[#8ad3fb] focus:border-[2px]";
  // Thêm class cụ thể nếu disabled là true
  if (className) {
    classNames += " text-right";
  }
  return (
    <div className="flex items-end mb-4 w-full">
      <div className="w-1/4 max-[599px]:w-full">
        <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
          {label}
          {checkRequire && <span style={{ color: "red" }}> (*)</span>}
        </label>
      </div>
      <div
        className="w-3/4 max-[599px]: border-[#d6d6d6] border rounded-md"
        style={{ ...style }}
      >
        <input
          className={classNames}
          id="inline0"
          type={type}
          placeholder=""
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </div>
  );
};
const DivSelect = ({
  label,
  listOptions,
  value,
  onChange,
  mode = "",
  style,
  showSearch = false,
  allowClear = true,
  checkRequire = null,
}) => {
  return (
    <div className="flex items-end mb-4 w-full">
      <div className="w-1/4 max-[599px]:w-full">
        <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
          {label}
          {checkRequire && <span style={{ color: "red" }}> (*)</span>}
        </label>
      </div>
      <div className="w-3/4 max-[599px]:" style={{ ...style }}>
        <div className="relative mt-auto">
          <Select
            showSearch={showSearch}
            mode={mode}
            className="w-full flex-wrap text-[13px]"
            id="select1"
            allowClear={allowClear}
            value={value}
            onChange={onChange}
          >
            {listOptions.map(({ label, value }) => (
              <Select.Option value={value} key={label}>
                {label}
              </Select.Option>
            ))}
          </Select>
        </div>
      </div>
    </div>
  );
};

export { DivInput, DivSelect };
