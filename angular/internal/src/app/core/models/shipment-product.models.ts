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

    categoryCode: string;
    
    countryOfOrigin: string

    quantity: number
    vnProductName: string
    categoryName: string;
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

    engProductName: string

    categoryName: string;
    vnProductName: string;
   // categoryCode: string;
    
    countryOfOrigin: string

    quantity: number

    unitPriceJpy: number

    productUrl: string

    description: string

    imageUrls?: string
    gender?: string
    material?: string
    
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
export class ShipmentUploadExcelProductResponseModel{
    successCount : number;
    errorRows: number[];
    isSuccess : boolean
}