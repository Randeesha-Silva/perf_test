import { BASEURL } from "../../src/config/config.js";
import { getRandomDate, getRandomInt } from "../../src/utils/data-util.js";
import { sleep } from "k6";
import { get } from "../../src/utils/http.js";
import { getTestOption } from '../../src/data/options.js';
import { validateLoginResponse } from '../bookings/uitls/assertion-util.js';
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
    const { formattedStartDate, formattedEndDate } = getRandomDate();
    const limit = getRandomInt()
    const page = getRandomInt();
    const url = `${BASEURL}/bookings?departureStartDate=${formattedStartDate}&departureEndDate=${formattedEndDate}&limit=${limit}&page=${page}`;
    const res = get(url, headers);  
    validateLoginResponse(res);
    console.log(res);
    sleep(1);
}


