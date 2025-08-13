
const RoundToEven = async ({number, fraction = 0}) => {
    // Kiểm tra nếu phần thập phân là .5
  const factor = Math.pow(10, fraction);
  const rounded = Math.round(number * factor);

  // Tìm phần thập phân sau khi làm tròn
  if (Math.abs(number * factor % 1) === 0.5) {
    const floorValue = Math.floor(number * factor);
    // Kiểm tra nếu phần nguyên là chẵn hay lẻ và làm tròn cho đúng
    if (floorValue % 2 !== 0) {
      return (Math.ceil(number * factor)) / factor;
    }
    return (floorValue) / factor;
  }

  // Nếu không phải .5, trả về làm tròn thông thường
  return rounded / factor;
};

export default RoundToEven;