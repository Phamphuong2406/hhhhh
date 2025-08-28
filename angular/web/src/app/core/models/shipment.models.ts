import { cl } from "@fullcalendar/core/internal-common";
import { ShippingAddressModel } from "./shipping-address.models";
import { ShipmentParcelModel } from "./shipment-parcel.models";
import { ShipmentProductModel } from "./shipment-product.models";

export class ShipmentModel {
    /// <summary>
    /// Mã lô hàng
    /// </summary>
    shipmentCode: string;

    /// <summary>
    /// Mã invoice
    /// </summary>
    invoiceCode: string;

    customerCode: string;

    serviceType: string;

    pod: string;

    poa: string;

    /// <summary>
    /// Số kiện
    /// </summary>
    shipmentUnitCount: number;

    /// <summary>
    /// Số link SP
    /// </summary>
    productLinksCount: number;

    /// <summary>
    /// Số lượng SP
    /// </summary>
    quantityOfProducts: number;

    /// <summary>
    /// Tổng thể tích
    /// </summary>
    totalVolume: number

    /// <summary>
    /// Tổng trọng lượng gộp
    /// </summary>
    totalGrossWeight: number;

    /// <summary>
    /// Trổng trọng lượng tính phí
    /// </summary>
    totalChargeableWeight: number;

    /// <summary>
    /// Trạng thái hồ sơ
    /// </summary>
    invoiceStatusId: number;

    invoiceStatusName: string;

    /// <summary>
    /// Trạng thái vận chuyển
    /// </summary>
    shippingStatusId: number

    shippingStatusName: string;

    description: string;

    shippedVia: string;

    remarks: string

    /// <summary>
    /// Điều kiện vận chuyển
    /// </summary>
    shippingTerm: string;

    /// <summary>
    /// Phương thức thanh toán
    /// </summary>
    termOfPayment: string;

    /// <summary>
    /// Chứng nhận xuất khẩu
    /// </summary>
    exportCertificate: boolean;

    /// <summary>
    /// Địa chỉ shipper
    /// </summary>
    deliveryAddress: string;

    /// <summary>
    /// SĐT shipper
    /// </summary>
    deliveryServiceNumber: string;

    /// <summary>
    /// Shipper
    /// </summary>
    deliveryServiceName: string;

    /// <summary>
    /// MST doanh nghiệp shipper
    /// </summary>
    deliveryServiceTaxCode: string

    /// <summary>
    /// Ngày bàn giao
    /// </summary>
    handoverDate: Date;
    totalDwWeightKg: number;

    /// <summary>
    /// Ngày tạo
    /// </summary>
    createdAt: Date;

    updatedAt?: Date;

    canUpdate: boolean;
    canDelete: boolean;
    canTransferToCS: boolean;

    shippingAddress: ShippingAddressModel

    comment: ShipmentCommentDto
    totalPriceJpy: number

}

export class ShipmentCommentDto {
    id: number;

    shipmentCode: string;

    target: string;

    message: string;

    createdAt: Date;

    readAt: Date;

    seen: boolean;

    hasAttachment: boolean;

    files: FileModel[]
}

export class FileModel {
    name: string;
    extension: string;
    url: string;
}

export class ShipmentCreateModel {

    /// <summary>
    /// Mã invoice
    /// </summary>
    invoiceCode: string;

    serviceType: string;

    customerCode?: string;

    POD: string;

    POA: string;


    description: string;

    shippedPer: string;

    remarks: string

    /// <summary>
    /// Điều kiện vận chuyển
    /// </summary>
    shippingTerm: string;

    /// <summary>
    /// Phương thức thanh toán
    /// </summary>
    termOfPayment: string;

    /// <summary>
    /// Chứng nhận xuất khẩu
    /// </summary>
    exportCertificate: boolean;

    /// <summary>
    /// Ngày tạo
    /// </summary>
    createAt: Date;

    /// <summary>
    /// Ngày bàn giao
    /// </summary>
    handoverDate?: Date;

    /// <summary>
    /// Địa chỉ shipper
    /// </summary>
    deliveryAddress: string;

    /// <summary>
    /// SĐT shipper
    /// </summary>
    deliveryServiceNumber: string;

    /// <summary>
    /// Shipper
    /// </summary>
    deliveryServiceName: string;

    /// <summary>
    /// MST doanh nghiệp shipper
    /// </summary>
    deliveryServiceTaxCode: string

}

export class ShipmentUpdateModel extends ShipmentCreateModel {
    shipmentCode: string
}

export class InvoicePreviewModel extends ShipmentModel{
    parcels: ParcelPreviewModel[]
}

export class ParcelPreviewModel extends ShipmentParcelModel{
    products: ShipmentProductModel[]
}

export class PackingListPreviewModel {
    parcelCode?: string;
    netWeightKg?: number;
    grossWeightKg?: number;
    lengthCm?: number;
    widthCm?: number;
    heightCm?: number;
    dwWeightKg?: number;
    volumeM3?: number;
    commodity?: string;
    janProductName: string;
    quantity: number;
    unit?: string;

}

export class ShipmentUploadExcelProductResponseModel{
    successCount : number;
    errorRows: number[];
    isSuccess : boolean
}