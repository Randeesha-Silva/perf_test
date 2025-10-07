export const generateQueryParamString = (queryParams = {}) => {
    const keys = Object.keys(queryParams);
    const values = Object.values(queryParams);
    let queryParamString = "";
    let modifiedParam = "";
    if (keys.length > 0) {
        for (let i = 0; i < keys.length; i++) {
            queryParamString =
                queryParamString + keys[i] + "=" + values[i] + "&";
        }
        modifiedParam =
            "?" + queryParamString.substring(0, queryParamString.length - 1);
    }

    return modifiedParam;
};
