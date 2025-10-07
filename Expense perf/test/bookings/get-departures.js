import { BASEURL } from "../../src/config/config.js";
import { getRandomInt } from "../../src/utils/data-util.js";
import { sleep } from "k6";
import { get } from "../../src/utils/http.js";
import { getTestOption } from '../../src/data/options.js';
import { validateLoginResponse } from './uitls/assertion-util.js';
import {productId} from '../../src/data/shared_data.js';
export const options = {
  ...getTestOption(),
};

const jsonData = JSON.parse(open("../../token.json"));



export function setup() {
    const { access_token } = jsonData;
    return {
        auth: {
            headers: {
                Authorization: `Bearer ${access_token}`,
                "x-api-key": `${__ENV.X_API_KEY}`,
                "Content-Type": "application/json",
            },
        },
    };
}

export function base(data) {
    const headers = data.auth;
    const limit = getRandomInt();
    const page = getRandomInt();
    const proId = productId[__VU % productId.length];
    const alldeparturesurl = `${BASEURL}/departures?page=${page}&limit=${limit}&productId=${proId}`;
   
    const res = get(alldeparturesurl, headers);  
    validateLoginResponse(res);
    sleep(1);
}


