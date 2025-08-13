import moment from "moment";

export function convertToOptionList(string) {
    const optionArr = string.split("|");
    return optionArr.map((item) => ({
        label: item,
        value: item,
    }))
}

export function getCurrentDate() {
    return moment().format('YYYY-MM-DD');
}

export function getBeginOfMonth() {
    return moment().startOf('month').format('YYYY-MM-DD');
}
export function getEndOfMonth() {
    return moment().endOf('month').format('YYYY-MM-DD')
}
export function getBeginOfMonth5YearsAgo() {
    return moment().startOf('month').subtract(5, 'years').format('YYYY-MM-DD');
}
export function getEndOfMonth5YearsLater() {
    return moment().endOf('month').add(5, 'years').format('YYYY-MM-DD')
}