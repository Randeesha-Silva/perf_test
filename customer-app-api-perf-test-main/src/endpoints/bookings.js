import { get } from "../utils/http"

export const getBookings = (url) => {
    return get(url)
}

export const getProductsById = (producturl) => {
    return get(producturl)
}

export const getProducts = (allproducturl) => {
    return get(allproducturl)
}

export const getdepartures = (alldeparturesurl) => {
    return get(alldeparturesurl)
}

export const getdeparturesById = (departuresurl) => {
    return get(departuresurl)
}