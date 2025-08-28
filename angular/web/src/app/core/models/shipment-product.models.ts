export class ShipmentProductModel
{
    id:string

    /// <summary>
    /// Mã lô hàng
    /// </summary>
    shipmentCode: string

    /// <summary>
    /// Mã kiện
    /// </summary>
    parcelCode : string;

    customerCode: string;

    janCode: string;

    janProductName:string;

    engProductName: string

    vnProductName: string

    categoryName: string;
    
    countryOfOrigin: string

    quantity: number

    unitPriceJpy: number

    productUrl: string

    description: string

    imageUrls: string

    material: string

    gender: string

    createdAt: Date

    updatedAt: Date

    canUpdate: boolean

    canDelete: boolean

    dataInvalid: boolean

    productHasPin: boolean

    note: string
}

export class ShipmentProductCreateModel
{

    /// <summary>
    /// Mã lô hàng
    /// </summary>
    shipmentCode: string

    /// <summary>
    /// Mã kiện
    /// </summary>
    parcelCode : string;

    janCode: string;

    janProductName:string;

    engProductName: string;

    vnProductName: string;
    
    categoryName: string;
    
    countryOfOrigin: string

    quantity: number

    unitPriceJpy: number

    productUrl: string

    description: string

    imageUrls?: string
    gender?: string
    material?: string
    productHasPin: boolean
    
}

export class ShipmentProductUpdateModel extends ShipmentProductCreateModel{
    id : number;
}


export class ShipmentImportManyProductRequestModel{
    shipmentCode: string;
    parcelCode:string;
    items:  ShipmentImportManyProductDetailModel[];
    byJanCode: boolean
}

export class ShipmentImportManyProductDetailModel{
    searchTerm: string;
    quantity: number;
}

export class ShipmentUploadProductExcelRequestModel{
    shipmentCode: string;
    parcelCode: string;
    base64String: string;
}

export class ShipmentUploadInvoiceExcelRequestModel{
    serviceCode: string;
    base64String: string;
    config?: ImportShipmentExcelConfig
}

export class ShipmentUploadExcelShipmentResponse{
    errors?: string[]
}

export class ImportShipmentExcelConfig{
    /// <summary>
    /// Row cuối cùng trong Sheet Invoice
    /// </summary>
    invoiceLastDataRow?: number

    // <summary>
    /// Row cuối cùng trong sheet Dim
    /// </summary>
    dimLastDataRow?: number
}

