import { MdOutlineFileUpload } from 'react-icons/md';
import { IoIosCloseCircle } from 'react-icons/io';
import convertToBase64 from '../Helpers/convertToBase64';
import { useRef } from 'react';
import { useAppContext } from '../../Context/AppProvider';
import { isFileExtensionAllowed } from '../Helpers/validateForm';
import FileHelper from '../Helpers/fileHelper';

const allowExtendFile = ['png', 'jpg', 'jpeg', 'PNG', 'JPEG', 'JPG'];

function InputFile({
  icon,
  name,
  type,
  files,
  onAddFile,
  onRemoveFile,
  multiple = false,
  showFiles = false,
  content = 'Tải tệp lên',
  isTimestamp = false,
}) {
  const { setNotic } = useAppContext();
  const inputRef = useRef(null);

  const handleChangeFile = (e) => {
    if (multiple === true) {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        let checkEntendFile = false;
        for (const file of files) {
          if (file.size > 26214400) {
            setNotic({
              result: 'error',
              message: `Tệp tin ${file.name} vượt quá 25Mb`,
            });
            checkEntendFile = true;
            break;
          }
          if (
            type === 'image' &&
            !isFileExtensionAllowed(allowExtendFile, file.name)
          ) {
            setNotic({
              result: 'error',
              message:
                "Tệp ảnh không đúng định dạng. Chấp nhận tệp 'png, jpg, jpeg'",
            });
            checkEntendFile = true;
            break;
          }
        }

        if (checkEntendFile) return;

        Promise.all(
          files.map((file) => {
            return convertToBase64(file);
          })
        )
          .then((result) => {
            const fileObjs = result.map((base64, index) => ({
              base64URL: base64,
              name: files[index].name,
            }));
            onAddFile(fileObjs);
          })
          .catch((err) => {
            // console.log(err);
            setNotic({
              result: 'error',
              message: 'Tệp tin lỗi!!!',
            });
          });
      }
    } else {
      const file = e.target.files[0];
      if (!file) return null;
      if (file.size > 26214400) {
        setNotic({
          result: 'error',
          message: 'Tệp tin không được vượt quá 25Mb',
        });
        return null;
      }
      if (
        type === 'image' &&
        !allowExtendFile.includes(file.name.split('.').pop())
      ) {
        setNotic({
          result: 'error',
          message:
            "Tệp ảnh không đúng định dạng. Chấp nhận tệp 'png, jpg, jpeg'",
        });
        return;
      }
      convertToBase64(file)
        .then((result) => {
          onAddFile({
            base64URL: result,
            name: file.name,
          });
          inputRef.current.value = null;
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const removeFile = (fileName) => {
    onRemoveFile(fileName);
    inputRef.current.value = null;
  };

  return (
    <>
      <label htmlFor={name} className="flex items-center cursor-pointer">
        {icon ? (
          icon
        ) : (
          <MdOutlineFileUpload className="w-5 h-5 text-blue-500" />
        )}
        <span className="text-blue-500">{content}</span>
      </label>
      <input
        id={name}
        name={name}
        type="file"
        onChange={handleChangeFile}
        className="hidden"
        multiple={multiple}
        ref={inputRef}
      />
      {!multiple
        ? files.length > 0 &&
          showFiles && (
            <div className="inline-flex items-center bg-blue-100 rounded-full py-1 px-2 my-1 text-blue-600">
              <span className="mr-2">
                {isTimestamp
                  ? FileHelper.RemoveTimeStamp(files[0].name)
                  : files[0].name}
              </span>
            </div>
          )
        : showFiles && (
            <ul className="flex flex-wrap list-none p-0 min-w-[474px]">
              {files &&
                files.map((file) => (
                  <li
                    key={file.name}
                    className="flex items-center bg-blue-100 rounded-full py-1 px-2 my-1 text-blue-600"
                  >
                    <span className="mr-2">
                      {isTimestamp
                        ? FileHelper.RemoveTimeStamp(file.name)
                        : file.name}
                    </span>
                    <button onClick={() => removeFile(file.name)}>
                      <IoIosCloseCircle className="text-red-600" />
                    </button>
                  </li>
                ))}
            </ul>
          )}
    </>
  );
}

export default InputFile;
