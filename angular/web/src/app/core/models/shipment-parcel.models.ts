import { ShippingAddressModel } from "./shipping-address.models";

export class ShipmentParcelModel {
    /// <summary>
    /// Mã lô hàng
    /// </summary>
    shipmentCode: string

    customerCode: string;

    /// <summary>
    /// Mã kiện
    /// </summary>
    parcelCode: string;

    /// <summary>
    /// Mã kiện khách hàng nhập
    /// </summary>
    customerEnterParcelCode: string;

    /// <summary>
    /// Loại kiện
    /// </summary>
    parcelType: string;

    parcelTypeName: string;

    grossWeightKg: number
    netWeightKg: number
    dwWeightKg: number


    lengthCm: number

    widthCm: number

    heightCm: number

    volumeCm3: number

    volumeM3: number

    hasPinProduct: boolean

    productLinksCount: number

    quantityOfProducts: number

    canUpdate: boolean

    canDelete: boolean
    totalPriceJpy: number
    shippingAddress: ShippingAddressModel
    dataInvalid: boolean
}

export class ShipmentParcelCreateModel{
     /// <summary>
    /// Mã lô hàng
    /// </summary>
    shipmentCode: string

    /// <summary>
    /// Mã kiện khách hàng nhập
    /// </summary>
    customerEnterParcelCode: string;

    /// <summary>
    /// Loại kiện
    /// </summary>
    parcelType: string;

    grossWeightKg: number

    lengthCm: number

    widthCm: number

    heightCm: number
}

export class ShipmentParcelUpdateModel extends ShipmentParcelCreateModel{
    parcelCode: string;

    hasPinProduct: boolean;
}