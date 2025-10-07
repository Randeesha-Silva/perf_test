import { SharedArray } from 'k6/data';


export const depData = JSON.parse(open('../../src/data/departureIds.json'));

 export const departureIds = new SharedArray('depId list', function () {
  return depData.departureIds;
});

export const productData = JSON.parse(open('../../src/data/productIds.json'));

 export const productId = new SharedArray('productId list', function () {
  return productData.productId;
});

export const productcodeData = JSON.parse(open('../../src/data/productCodes.json'));

 export const productCode = new SharedArray('productCode list', function () {
  return productcodeData.productCode;
});