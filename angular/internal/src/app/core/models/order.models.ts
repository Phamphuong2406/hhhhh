export class OrderDto {
  id: number;
  refCode: string;
  customerCode: string;
  customerName: string;
  customerRefCode: string;
  description: string;
  createdAt: string;
  statusId: number;
  statusName: string;
  actionTime: string;
  phoneNumber: string;
  domTrackingId: string;
  deliveryAddress: string;
  paymentStatusId: string;
  paymentStatusName: string;
  paymentTime: string;
}

export class OrderCreateOrUpdateModel {
  refCode: string;
  customerCode: string;
  createdAt: string;
  phoneNumber: string;
  deliveryAddress: string;
  domTrackingId: string;
  paymentStatusId: string;
  paymentStatusName: string;
  paymentTime: string;
}
