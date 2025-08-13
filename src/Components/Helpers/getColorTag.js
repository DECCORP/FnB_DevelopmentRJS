const getColorTag = (status) => {
    let color;
    switch (status) {
        case 0: color = "#5eead4"; break;
        case 1: color = "#fde047"; break;
        case 2: color = "#2563eb"; break;
        case 5: color = "#7dd3fc"; break;
        case 6: color = "#fca5a5"; break;
        case 404: color = "#d1d5db"; break;
        default: color = "";
    }

    return color;
}

export default getColorTag;