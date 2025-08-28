export class JanProductModel {

    varId: string

    janCode: string;

    janProductName: string;
    
    vnProductName: string;

    engProductName: string;

    categoryCode: string;

    categoryName: string;

    countryOfOrigin: string;

    countryOfOriginName: string;

    unitPriceJpy: number

    productUrl: string;

    description: string;

    imageUrls: string;

    imageUrlItems: string[];

    createdAt: Date
}

export class ProductSearchResultModel {
    JANCode: string;
    JpProductName: string;
    EnProductName: string;
    ProductType: string;
    Original: string;
    Price: string;
    PriceValue: number;
    Link: string;
    ImgUrl: string;
    Description: string;
  }