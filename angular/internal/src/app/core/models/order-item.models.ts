export class OrderItemDto {
  id: number;
  refCode: string;
  productName: string;
  quantity: number;
  weight: number;
  paymentCod: number;
  shppingFee: number;
  orderTotal: number;
}

export class OrderItemCreateOrUpdateModel {
  refCode: string;
  productName: string;
  quantity: number;
  weight: number;
  paymentCod: number;
  shppingFee: number;
  orderTotal: number;
}
