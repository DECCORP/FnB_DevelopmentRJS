import moment from 'moment';

function Label({
  name,
  required = false,
  right = false,
  className,
  type = '',
}) {
  return (
    <label
      className={`block ${
        right ? 'md:text-right' : 'md:text-left'
      } mb-1 md:mb-0 pl-1 pr-4 text-[13px] truncate w-full ${className}`}
      title={name}
    >
      {type === 'date' ? moment(name).format('DD-MM-yyyy') : name}{' '}
      {required && <span className="text-red-500">(*)</span>}
    </label>
  );
}

export default Label;
