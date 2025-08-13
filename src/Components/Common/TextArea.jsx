import React, { useRef, useEffect, useState } from 'react';

function TextArea({
  id,
  name,
  required = false,
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled = false,
  readOnly = false,
  highlight = false,
  multiple = false,
  className = "",
  type = "textarea",
  maxRows = 10  // Add a max rows limit to prevent infinite growth
}) {
  const textareaRef = useRef(null);
  const [text, setText] = useState("");
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value); // giữ state nội bộ
    onChange(e); // thông báo cho cha
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Reset height to auto to correctly calculate scrollHeight
      textarea.style.height = 'auto';
      
      // Calculate the new height based on scroll height
      const scrollHeight = textarea.scrollHeight;
      const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight);
      const maxHeight = lineHeight * maxRows;

      // Set the height, respecting the max rows limit
      textarea.style.height = scrollHeight > maxHeight 
        ? `${maxHeight}px` 
        : `${scrollHeight}px`;
    }
    setText(value);
  }, [value, maxRows]);

  return (
    <>
      <textarea 
        ref={textareaRef}
        id={id}
        
        // inputnoborder focus:border-[#8ad3fb] focus:border-[2px] py-0 border-[#d6d6d6] border content-start leading-6 rounded-md
        //${readOnly ? "cursor-not-allowed bg-gray-200" : ""} 
        className={`
          text-[13px] block mb-1 md:mb-0 pr-3 pl-1 h-7 content-end w-full leading-7 rounded-md  outline-0 focus:border-[#8ad3fb] focus:border-[2px] outline-none
          ${highlight ? "text-red-600 bg-yellow-400 font-semibold text-sm" : ""} 
          ${className}
        `}
        name={name}
        type={"textarea"}
        placeholder={placeholder}
        value={text}
        defaultValue={defaultValue}
        onChange={(e) => { handleChange(e)
          // if (e.target.value.includes("'")) {
          //   return null;
          // } else {
          //   onChange(e);
          // }
        }}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        multiple={multiple}
        rows={1}
        spellCheck="false"
      />
    </>
  );
}

export default TextArea;