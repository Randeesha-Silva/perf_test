import { writeFileSync, existsSync, readFileSync } from "fs";
import path from "path";

export const writer = async (data, fileName) => {
  const filePath = path.join(process.cwd(), fileName);
  try {
    writeFileSync(filePath, JSON.stringify(data));
    console.log(`Data appended to ${fileName} successfully.`);
  } catch (err) {
    console.error(`Error appending to ${fileName} :`, err);
  }
};

export const reader = (fileName) => {
  const filePath = path.join(process.cwd(), fileName);

  if (existsSync(filePath)) {
    try {
      const data = readFileSync(filePath, "utf8");
      const jsonData = JSON.parse(data);
      return {
        data: jsonData,
        isDataAvailable: true,
      };
    } catch (err) {
      console.error("Error:", err);
    }
  }
  return {
    data: {},
    isDataAvailable: false,
  };
};
