const getColorRowByStatus = (status) => {
    let cs = "";
    switch (status) {
        case 0: cs = "bg-green-300"; break;
        case 1: cs = "bg-yellow-300"; break;
        case 2: cs = "bg-sky-600"; break;
        case 5: cs = "bg-sky-300"; break;
        case 6: cs = "bg-red-300"; break;
        case 404: cs = "bg-btnCancel"; break;
        default: cs = "";
    }

    return cs;
}

export default getColorRowByStatus;