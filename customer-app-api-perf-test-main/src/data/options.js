import { loadOptions } from "./load-option.js";
import { stressOptions } from "./stress-option.js";
import { spikesOptions } from "./spikes-option.js";
import { loadOption } from "./load-option_01.js";
const options = [...loadOptions, ...stressOptions, ...spikesOptions,...loadOption];

export const getTestOption = () => {
const runnigOption = __ENV.OPTION;
  return options.find((sc) => sc.scenario === runnigOption).option;
};
