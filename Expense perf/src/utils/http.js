import http from "k6/http";

export const post = (url, payload, params = {}) => {
    return http.post(url, payload, params);
};

export const get = (url, params = {}) => {
    const res = http.get(url, params);
    return res;
};

export const update = (url, payload, params = {}) => {
    const res = http.put(url, payload, params);
    return res;
};
